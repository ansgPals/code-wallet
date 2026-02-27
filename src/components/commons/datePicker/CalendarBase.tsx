import React, { useState, useRef, useCallback } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import dayjs from "dayjs";
import "react-day-picker/dist/style.css";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { ko } from "react-day-picker/locale";
import { centerBoxStyles, spaceBetweenBoxStyles } from "@/styles/modules";
import type { CalendarBaseProps, DatePickerViewMode } from "@/types";
import { IconChevronLeft, IconChevronRight } from "@/assets/icons";

export const CalendarBase: React.FC<CalendarBaseProps> = ({
  month,
  onMonthChange,
  selected,
  onSelect,
  mode = "single",
  onDayClick,
  maxDate,
  minDate,
  onViewChange,
  hoveredDate: externalHoveredDate,
  onHoveredDateChange,
}) => {
  const maxDateAsDate = maxDate ? dayjs(maxDate).toDate() : undefined;
  const minDateAsDate = minDate ? dayjs(minDate).toDate() : undefined;
  const [view, setView] = useState<DatePickerViewMode>("calendar");
  const [internalHoveredDate, setInternalHoveredDate] = useState<
    Date | undefined
  >(undefined);

  // 외부에서 hoveredDate를 받으면 사용하고, 없으면 내부 state 사용
  const hoveredDate =
    externalHoveredDate !== undefined
      ? externalHoveredDate
      : internalHoveredDate;
  const setHoveredDate = onHoveredDateChange || setInternalHoveredDate;

  // throttle을 위한 ref
  const throttleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastHoveredDateRef = useRef<Date | undefined>(undefined);

  const handleThrottledHover = useCallback(
    (day: Date) => {
      if (throttleTimerRef.current) {
        clearTimeout(throttleTimerRef.current);
      }
      throttleTimerRef.current = setTimeout(() => {
        if (lastHoveredDateRef.current?.getTime() !== day.getTime()) {
          lastHoveredDateRef.current = day;
          setHoveredDate(day);
        }
      }, 30);
    },
    [setHoveredDate]
  );

  const updateView = (newView: DatePickerViewMode) => {
    setView(newView);
    onViewChange?.(newView);
  };

  const decadeStart = Math.floor(month.year() / 10) * 10;
  const decadeYears = Array.from({ length: 10 }, (_, i) => decadeStart + i);
  const today = dayjs().toDate();
  const handleSelectYear = (year: number) => {
    onMonthChange(month.year(year));
    updateView("year");
  };

  const handleSelectMonth = (monthIndex: number) => {
    onMonthChange(month.month(monthIndex));
    updateView("calendar");
  };

  const Header = () => {
    const handlePrev = () => {
      switch (view) {
        case "calendar":
          onMonthChange(month.subtract(1, "month"));
          break;
        case "decade":
          onMonthChange(month.year(decadeStart - 10));
          break;
        case "year":
          onMonthChange(month.year(month.year() - 1));
          break;
      }
    };
    const handleNext = () => {
      switch (view) {
        case "calendar":
          onMonthChange(month.add(1, "month"));
          break;
        case "decade":
          onMonthChange(month.year(decadeStart + 10));
          break;
        case "year":
          onMonthChange(month.year(month.year() + 1));
          break;
      }
    };

    const getContent = () => {
      switch (view) {
        case "calendar":
          return month.format("YYYY.MM");
        case "decade":
          return decadeStart + " - " + (decadeStart + 9);
        case "year":
          return month.year();
      }
    };

    return (
      <StyledNav>
        <button onClick={handlePrev}>
          <IconChevronLeft />
        </button>
        <span
          className={view === "calendar" ? "cursor-pointer" : ""}
          onClick={() => view === "calendar" && updateView("decade")}
        >
          {getContent()}
        </span>
        <button onClick={handleNext}>
          <IconChevronRight />
        </button>
      </StyledNav>
    );
  };

  const getModifiers = (
    rangeSelected: DateRange | undefined,
    hoveredDate: Date | undefined,
    hoverRange: DateRange | undefined
  ) => {
    return {
      range_middle:
        rangeSelected?.from && rangeSelected?.to
          ? {
              after: rangeSelected.from,
              before: rangeSelected.to,
            }
          : undefined,
      range_hover: hoveredDate
        ? (day: Date) => {
            const dayTime = dayjs(day).startOf("day").toDate().getTime();
            const hoverTime = dayjs(hoveredDate)
              .startOf("day")
              .toDate()
              .getTime();
            return dayTime === hoverTime;
          }
        : undefined,

      hoverfrom: hoverRange?.from
        ? (day: Date) => {
            const dayTime = dayjs(day).startOf("day").toDate().getTime();
            const fromTime = dayjs(hoverRange.from)
              .startOf("day")
              .toDate()
              .getTime();
            return dayTime === fromTime;
          }
        : undefined,
      hoverto: hoverRange?.to
        ? (day: Date) => {
            const dayTime = dayjs(day).startOf("day").toDate().getTime();
            const toTime = dayjs(hoverRange.to)
              .startOf("day")
              .toDate()
              .getTime();
            return dayTime === toTime;
          }
        : undefined,
      hovermiddle: hoverRange
        ? (day: Date) => {
            if (!hoverRange.from || !hoverRange.to) return false;
            const dayTime = dayjs(day).startOf("day").toDate().getTime();
            const startTime = dayjs(hoverRange.from)
              .startOf("day")
              .toDate()
              .getTime();
            const endTime = dayjs(hoverRange.to)
              .startOf("day")
              .toDate()
              .getTime();
            // 시작과 끝 날짜를 제외한 중간 날짜들
            return dayTime > startTime && dayTime < endTime;
          }
        : undefined,
    };
  };

  const Body = () => {
    if (view === "calendar") {
      if (mode === "range") {
        const rangeSelected = selected as DateRange | undefined;

        const getHoverRange = () => {
          if (!rangeSelected?.from || !hoveredDate) return undefined;

          const start = dayjs(rangeSelected.from).startOf("day").toDate();
          const end = dayjs(hoveredDate).startOf("day").toDate();

          // 같은 날짜면 범위 없음
          if (start.getTime() === end.getTime()) return undefined;

          // 날짜 정렬 (작은 날짜가 앞에 오도록)
          const [minDate, maxDate] = start <= end ? [start, end] : [end, start];

          return {
            from: minDate,
            to: maxDate,
          };
        };

        const hoverRange = getHoverRange();

        return (
          <StyledDayPickerWrapper>
            <StyledDayPicker
              mode="range"
              month={month.toDate()}
              onMonthChange={(date) => onMonthChange(dayjs(date))}
              selected={rangeSelected}
              onDayClick={(day) => {
                if (onDayClick && day) {
                  onDayClick(day);
                }
              }}
              onDayMouseEnter={(day) => {
                if (rangeSelected?.from && !rangeSelected?.to) {
                  handleThrottledHover(day);
                }
              }}
              showOutsideDays
              today={today}
              weekStartsOn={0}
              fixedWeeks
              disabled={(day) => {
                if (minDateAsDate && day < minDateAsDate) return true;
                if (maxDateAsDate && day > maxDateAsDate) return true;
                return false;
              }}
              modifiersClassNames={{
                range_start: "range-start",
                range_end: "range-end",
                range_middle: "range-middle",
                range_hover: "range-hover",
                hoverfrom: "hover-from",
                hoverto: "hover-to",
                hovermiddle: "hover-middle",
              }}
              locale={ko}
              modifiers={getModifiers(rangeSelected, hoveredDate, hoverRange)}
            />
          </StyledDayPickerWrapper>
        );
      }
      return (
        <StyledDayPicker
          mode="single"
          month={month.toDate()}
          onMonthChange={(date) => onMonthChange(dayjs(date))}
          selected={selected as Date | undefined}
          onSelect={onSelect}
          showOutsideDays
          today={today}
          weekStartsOn={0}
          fixedWeeks
          locale={ko}
          disabled={(day) => {
            if (minDateAsDate && day < minDateAsDate) return true;
            if (maxDateAsDate && day > maxDateAsDate) return true;
            return false;
          }}
        />
      );
    }
    if (view === "decade")
      return (
        <StyledDecadeGrid>
          {decadeYears.map((y) => (
            <StyledGridItem
              isSelected={month.year() === y}
              key={y}
              onClick={() => handleSelectYear(y)}
            >
              {y}
            </StyledGridItem>
          ))}
        </StyledDecadeGrid>
      );

    if (view === "year")
      return (
        <StyledYearGrid>
          {Array.from({ length: 12 }, (_, i) => (
            <StyledGridItem
              isSelected={month.month() + 1 === i + 1}
              key={i}
              onClick={() => handleSelectMonth(i)}
            >
              {dayjs().month(i).format("M월")}
            </StyledGridItem>
          ))}
        </StyledYearGrid>
      );
  };

  return (
    <Wrapper>
      <Header />
      <Body />
    </Wrapper>
  );
};

const fadeInHoverBg = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const fadeInHoverText = keyframes`
  from {
    color: #3d4a5c;
  }
  to {
    color: #ffffff;
  }
`;

const Wrapper = styled.div`
  width: 24.5rem;
  overflow: hidden;
`;

const StyledDayPickerWrapper = styled.div`
  width: 100%;
`;

const StyledNav = styled.div`
  ${spaceBetweenBoxStyles};
  font-weight: 600;
  margin: 0 0 2.2rem 0;

  > button {
    border: unset;
    background: unset;
    cursor: pointer;
    padding: 0.1rem;

    ${centerBoxStyles};
    > svg {
      stroke: ${({ theme }) => theme.colors.neutrals400};
    }
  }
  > span {
    &.cursor-pointer {
      cursor: pointer;
    }
    user-select: none;
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.6;
    color: ${(props) => props.theme.colors.neutrals900};
  }
`;

const StyledDecadeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  button {
    height: 4.8rem;
  }
`;

const StyledYearGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  button {
    height: 6rem;
  }
`;

const StyledGridItem = styled.button<{ isSelected: boolean }>`
  cursor: pointer;
  border: unset;

  border-radius: 0.8rem;
  font-size: 1.4rem;
  font-weight: 600;
  color: ${(props) =>
    props.isSelected
      ? props.theme.colors.white
      : props.theme.colors.neutrals800};
  background: ${({ isSelected, theme }) =>
    isSelected ? theme.colors.primary500 : theme.colors.white};
  &:hover {
    background: ${({ isSelected, theme }) =>
      isSelected ? theme.colors.primary50 : theme.colors.white};
  }
`;

const StyledDayPicker = styled(DayPicker)<{ mode: "single" | "range" }>`
  * {
    font-family: "Pretendard", sans-serif;
    user-select: none;
  }
  --rdp-accent-color: ${({ theme }) => theme.colors.primary500};
  .rdp-month_caption,
  .rdp-nav {
    display: none;
  }
  .rdp-weekdays {
    > th {
      height: 3.5rem;
      line-height: 3.5rem;
      text-align: center;
      padding: unset;
      color: ${({ theme }) => theme.colors.neutrals500};
      font-size: 1.2rem;
    }
  }

  .rdp-day {
    width: fit-content;
    height: fit-content;
    position: relative;
  }
  .rdp-day_button {
    width: 3.5rem;
    height: 3.5rem;
    border: unset;
    color: ${({ theme }) => theme.colors.neutrals800};
    font-size: 1.4rem;
    font-weight: 600;
    background-color: transparent;
    position: relative;
    z-index: 1;
    transition: color 0.3s ease-in-out;
  }

  .rdp-day_button::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: transparent;
    border-radius: inherit;
    opacity: 0;
    z-index: -1;
    pointer-events: none;
    will-change: opacity;
    transform: translateZ(0);
  }

  .rdp-outside:not(.rdp-disabled) > .rdp-day_button {
    color: ${({ theme }) => theme.colors.neutrals500};
  }

  .rdp-selected:not(.rdp-outside, .range-start, .range-end, .range-middle)
    > button {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.primary500};
    border-radius: 0.8rem;
  }
  .rdp-selected.range-start.range-end {
    > button {
      color: ${({ theme }) => theme.colors.white};
      background-color: ${({ theme }) => theme.colors.primary500};
      border-radius: 0.8rem;
    }
  }
  .range-start:not(.rdp-outside, .range-end) > button {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.primary500};
    border-radius: 0.8rem 0 0 0.8rem;
  }

  .range-end:not(.rdp-outside, .range-start.range-end) > button {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.primary500};
    border-radius: 0 0.8rem 0.8rem 0;
  }

  .range-middle:not(.rdp-outside) {
    background-color: ${({ theme }) => theme.colors.primaryOp01};
    > button {
      color: ${({ theme }) => theme.colors.neutrals800};
    }
  }

  .hover-from:not(.rdp-outside) > button {
    border-radius: 0.8rem 0 0 0.8rem;
  }
  .hover-to:not(.rdp-outside) > button {
    border-radius: 0 0.8rem 0.8rem 0;
  }

  .hover-from:not(.rdp-outside, .rdp-selected),
  .hover-to:not(.rdp-outside, .rdp-selected) {
    > button {
      color: ${({ theme }) => theme.colors.white};
      animation: ${fadeInHoverText} 0.3s ease-in-out forwards;
      &::before {
        background-color: ${({ theme }) => theme.colors.primary500};
        animation: ${fadeInHoverBg} 0.5s ease-in-out forwards;
      }
    }
  }

  .hover-middle:not(.rdp-outside, .range-hover) > button {
    color: ${({ theme }) => theme.colors.neutrals800};
    background-color: ${({ theme }) => theme.colors.neutralsOp01};
    border-radius: unset;
  }

  /* 기타 */
  .rdp-disabled {
    opacity: 0.8;
    > button {
      color: ${({ theme }) => theme.colors.neutrals300};
    }
  }

  .rdp-today:not(
      .rdp-outside,
      .range-start,
      .range-end,
      .hover-from,
      .hover-to,
      .rdp-selected
    )
    > .rdp-day_button {
    color: ${({ theme }) => theme.colors.primary500} !important;
  }
`;
