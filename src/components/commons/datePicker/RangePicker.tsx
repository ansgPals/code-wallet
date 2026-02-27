import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarBase } from "@/components/commons/datePicker/CalendarBase";
import dayjs from "dayjs";
import styled from "@emotion/styled";
import Input from "@/components/commons/Input";
import Portal from "@/components/commons/Portal";
import { useOutsideClick, useToggle } from "@/hooks";
import type { RangePickerProps, RangeStateType } from "@/types";
import { IconCalendarCheck, IconX } from "@/assets/icons";

/** 두 개 캘린더 세로 높이 추정 */
const RANGE_POPOVER_HEIGHT_ESTIMATE = 320;

export const RangePicker = (props: RangePickerProps) => {
  const {
    placeholder = "시작일 ~ 종료일",
    value = [],
    onChange,
    dateFormat = "YYYY/MM/DD",
    minDate,
    maxDate,
    isRequired,
    helperText,
    ...inputProps
  } = props;

  const [isOpen, handleIsOpen] = useToggle(false);

  const [range, setRange] = useState<RangeStateType>();
  const [leftMonth, setLeftMonth] = useState(dayjs());
  const [rightMonth, setRightMonth] = useState(dayjs().add(1, "month"));

  const [leftView, setLeftView] = useState<"calendar" | "decade" | "year">(
    "calendar"
  );
  const [rightView, setRightView] = useState<"calendar" | "decade" | "year">(
    "calendar"
  );

  const handleLeftViewChange = (view: "calendar" | "decade" | "year") => {
    setLeftView(view);
    // 달력 뷰로 돌아올 때 달 조정 (최신 상태를 사용하기 위해 함수형 업데이트)
    if (view === "calendar") {
      setLeftMonth((currentLeftMonth) => {
        setRightMonth((currentRightMonth) => {
          // 왼쪽 달력이 오른쪽 달력보다 미래이거나 같으면 오른쪽 달력 조정
          if (!currentLeftMonth.isBefore(currentRightMonth, "month")) {
            return currentLeftMonth.add(1, "month");
          }
          return currentRightMonth;
        });
        return currentLeftMonth;
      });
    }
  };

  const handleRightViewChange = (view: "calendar" | "decade" | "year") => {
    setRightView(view);
    // 달력 뷰로 돌아올 때 달 조정 (최신 상태를 사용하기 위해 함수형 업데이트)
    if (view === "calendar") {
      setRightMonth((currentRightMonth) => {
        setLeftMonth((currentLeftMonth) => {
          // 오른쪽 달력이 왼쪽 달력보다 과거이거나 같으면 왼쪽 달력 조정
          if (!currentRightMonth.isAfter(currentLeftMonth, "month")) {
            return currentRightMonth.subtract(1, "month");
          }
          return currentLeftMonth;
        });
        return currentRightMonth;
      });
    }
  };
  const [hoveredDate, setHoveredDate] = useState<Date | undefined>(undefined);
  const [popoverPosition, setPopoverPosition] = useState({
    top: 0,
    left: 0,
    openAbove: false,
  });
  const triggerRef = useRef<HTMLDivElement>(null);
  const addRef = useOutsideClick(handleIsOpen, isOpen);

  const updatePopoverPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const openAbove = spaceBelow < RANGE_POPOVER_HEIGHT_ESTIMATE;
    setPopoverPosition({
      top: openAbove
        ? rect.top - RANGE_POPOVER_HEIGHT_ESTIMATE - 8
        : rect.bottom + 8,
      left: rect.left,
      openAbove,
    });
  }, []);

  const handleOpen = () => {
    if (!isOpen) updatePopoverPosition();
    handleIsOpen();
  };

  const handleLeftMonthChange = (newMonth: dayjs.Dayjs) => {
    setLeftMonth(newMonth);
    if (leftView === "calendar") {
      setRightMonth((currentRightMonth) => {
        // 왼쪽 달력이 오른쪽 달력보다 미래이거나 같으면 오른쪽 달력 조정
        if (!newMonth.isBefore(currentRightMonth, "month")) {
          return newMonth.add(1, "month");
        }
        return currentRightMonth;
      });
    }
  };

  const handleRightMonthChange = (newMonth: dayjs.Dayjs) => {
    setRightMonth(newMonth);
    if (rightView === "calendar") {
      setLeftMonth((currentLeftMonth) => {
        // 오른쪽 달력이 왼쪽 달력보다 과거이거나 같으면 왼쪽 달력 조정
        if (!newMonth.isAfter(currentLeftMonth, "month")) {
          return newMonth.subtract(1, "month");
        }
        return currentLeftMonth;
      });
    }
  };

  const handleDayClick = (day: Date) => {
    if (!day) return;

    const isNewRange =
      (range?.from && range?.to) || (!range?.from && !range?.to);

    if (isNewRange) {
      setRange({ from: day, to: undefined });
    } else {
      const [start, end] = [dayjs(range?.from), dayjs(day)].sort((a, b) =>
        a.isAfter(b) ? 1 : -1
      );
      setRange({ from: start.toDate(), to: end.toDate() });
      setLeftMonth(start);
      setRightMonth(end.isSame(start, "month") ? end.add(1, "month") : end);

      onChange([start.format(dateFormat), end.format(dateFormat)]);
      handleIsOpen();
    }
  };

  const displayValue = value.length > 0 ? value.join(" ~ ") : "";

  const settingRange = () => {
    if (value.length > 0) {
      const start = dayjs(value[0]);
      const end = dayjs(value[1]);

      if (!start.isValid() || !end.isValid()) {
        console.warn("Invalid date in value:", value);
        return;
      }
      setRange({
        from: start.toDate(),
        to: end.toDate(),
      });
      setLeftMonth(start);
      setRightMonth(end.isSame(start, "month") ? end.add(1, "month") : end);
    } else {
      setRange(undefined);
      setHoveredDate(undefined);
      const today = dayjs();
      setLeftMonth(today);
      setRightMonth(today.add(1, "month"));
    }
  };

  const getIcon = () => {
    if (!isRequired && value && value.length > 0) {
      return (
        <IconX onClick={() => onChange([])} width="1.6rem" height="1.6rem" />
      );
    }
    return <IconCalendarCheck onClick={handleOpen} size={16} />;
  };

  useEffect(() => {
    if (!isOpen) return;
    updatePopoverPosition();
    window.addEventListener("resize", updatePopoverPosition);
    window.addEventListener("scroll", updatePopoverPosition, true);
    return () => {
      window.removeEventListener("resize", updatePopoverPosition);
      window.removeEventListener("scroll", updatePopoverPosition, true);
    };
  }, [isOpen, updatePopoverPosition]);

  useEffect(() => {
    if (isOpen) {
      setLeftView("calendar");
      setRightView("calendar");
      settingRange();
    } else {
      setHoveredDate(undefined);
    }
  }, [value, isOpen]);

  return (
    <StyledRangePicker
      ref={(el) => {
        triggerRef.current = el;
        addRef(el);
      }}
    >
      <Input
        {...inputProps}
        helperText={!isOpen ? helperText : undefined}
        readOnly
        isRequired
        value={displayValue}
        placeholder={placeholder}
        onClick={handleOpen}
        icon={getIcon()}
      />

      {isOpen && (
        <Portal>
          <StyledPopover
            ref={addRef}
            $position={popoverPosition}
            onMouseLeave={() => {
              setHoveredDate(undefined);
            }}
          >
            <CalendarBase
              month={leftMonth}
              onMonthChange={handleLeftMonthChange}
              selected={range}
              onDayClick={(day) => handleDayClick(day)}
              mode="range"
              minDate={minDate}
              maxDate={maxDate}
              hoveredDate={hoveredDate}
              onHoveredDateChange={setHoveredDate}
              onViewChange={handleLeftViewChange}
            />
            <CalendarBase
              month={rightMonth}
              onMonthChange={handleRightMonthChange}
              selected={range}
              onDayClick={(day) => handleDayClick(day)}
              mode="range"
              minDate={minDate}
              maxDate={maxDate}
              hoveredDate={hoveredDate}
              onHoveredDateChange={setHoveredDate}
              onViewChange={handleRightViewChange}
            />
          </StyledPopover>
        </Portal>
      )}
    </StyledRangePicker>
  );
};

const StyledRangePicker = styled.div`
  position: relative;
  width: fit-content;
  input {
    cursor: pointer !important;
  }
  > div > div {
    > svg {
      cursor: pointer;
    }
  }
`;

const StyledPopover = styled.div<{
  $position: { top: number; left: number; openAbove?: boolean };
}>`
  position: fixed;
  top: ${(props) => props.$position.top}px;
  left: ${(props) => props.$position.left}px;
  z-index: 400;
  background: ${(props) => props.theme.colors.white};
  display: flex;
  gap: 6rem;
  box-shadow:
    0 10px 8px 0 rgba(0, 0, 0, 0.04),
    0 4px 3px 0 rgba(0, 0, 0, 0.1);
  border-radius: 0.4rem;
  padding: 2.8rem 4.5rem 2.9rem 4.5rem;
`;
