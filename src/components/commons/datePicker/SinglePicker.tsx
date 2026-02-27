import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarBase } from "@/components/commons/datePicker/CalendarBase";
import dayjs from "dayjs";
import styled from "@emotion/styled";
import Input from "@/components/commons/Input";
import Portal from "@/components/commons/Portal";

import { IconCalendarCheck, IconX } from "@/assets/icons";

import { useOutsideClick, useToggle } from "@/hooks";
import type { SinglePickerProps } from "@/types";
import TimePicker from "@/components/commons/datePicker/TimePicker";

/** 캘린더만: ~320px, 타임피커 포함: ~400px */
const POPOVER_HEIGHT_ESTIMATE = { calendar: 330, withTime: 400 };

export const SinglePicker = (props: SinglePickerProps) => {
  const {
    placeholder = "날짜 선택",
    value,
    onChange,
    dateFormat = "YYYY-MM-DD",
    maxDate,
    minDate,
    helperText,
    isRequired,
    withTime = false,
    width,
    ...inputProps
  } = props;

  const [isOpen, handleIsOpen] = useToggle(false);
  const [month, setMonth] = useState(dayjs());
  const [popoverPosition, setPopoverPosition] = useState({
    top: 0,
    left: 0,
    openAbove: false,
  });
  const triggerRef = useRef<HTMLDivElement>(null);
  const addRef = useOutsideClick(handleIsOpen, isOpen);

  const resolvedFormat =
    withTime && !dateFormat.includes("H") && !dateFormat.includes("m")
      ? `${dateFormat} HH:mm`
      : dateFormat;

  const updatePopoverPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const popoverHeight =
      POPOVER_HEIGHT_ESTIMATE[withTime ? "withTime" : "calendar"];
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const openAbove = spaceBelow < popoverHeight;

    setPopoverPosition({
      top: openAbove ? rect.top - popoverHeight - 8 : rect.bottom + 8,
      left: rect.left,
      openAbove,
    });
  }, [withTime]);

  const onClickInput = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isOpen) updatePopoverPosition();
    handleIsOpen();
  };
  const onClear = () => {
    onChange("");
  };

  const getIcon = () => {
    if (!isRequired && value && value.length > 0) {
      return <StyledIconX onClick={onClear} width="1.6rem" height="1.6rem" />;
    }
    return <StlyledIconCalendarCheck onClick={onClickInput} size={16} />;
  };

  useEffect(() => {
    if (value) {
      setMonth(dayjs(value));
    }
  }, [value]);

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

  return (
    <StyledSinglePicker
      ref={(el) => {
        triggerRef.current = el;
        addRef(el);
      }}
    >
      <Input
        {...inputProps}
        width={width}
        helperText={!isOpen ? helperText : undefined}
        readOnly
        isRequired={isRequired}
        value={value ? dayjs(value).format(resolvedFormat) : ""}
        placeholder={placeholder}
        onClick={(e) => onClickInput(e)}
        icon={getIcon()}
      />
      {isOpen && (
        <Portal>
          <StyledPopover ref={addRef} $position={popoverPosition}>
            <CalendarBase
              maxDate={maxDate}
              minDate={minDate}
              month={month}
              onMonthChange={setMonth}
              selected={value ? dayjs(value).toDate() : undefined}
              onSelect={(d) => {
                const baseTime = value
                  ? dayjs(value)
                  : dayjs().hour(0).minute(0).second(0).millisecond(0);
                const next = withTime
                  ? dayjs(d as Date)
                      .hour(baseTime.hour())
                      .minute(baseTime.minute())
                  : dayjs(d as Date);
                onChange(next.format(resolvedFormat));
                if (!withTime) handleIsOpen();
              }}
            />
            {withTime && (
              <StyledTimePicker>
                <TimePicker
                  value={value ? dayjs(value).toDate() : undefined}
                  onSelect={(d) => {
                    onChange(dayjs(d as Date).format(resolvedFormat));
                    handleIsOpen();
                  }}
                />
              </StyledTimePicker>
            )}
          </StyledPopover>
        </Portal>
      )}
    </StyledSinglePicker>
  );
};

const StyledIconX = styled(IconX)`
  stroke: ${({ theme }) => theme.colors.neutrals500};
`;
const StlyledIconCalendarCheck = styled(IconCalendarCheck)`
  stroke: ${({ theme }) => theme.colors.neutrals500};
`;
const StyledTimePicker = styled.div``;
const StyledSinglePicker = styled.div`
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
  box-shadow:
    0 10px 8px 0 rgba(0, 0, 0, 0.04),
    0 4px 3px 0 rgba(0, 0, 0, 0.1);
  border-radius: 0.4rem;
  padding: 2.8rem 3.5rem 2.9rem 3.5rem;
`;
