import { columnBoxStyles, normalBoxStyles } from "@/styles/modules";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useRef, useState } from "react";
interface TimePickerProps {
  value: Date | undefined;
  onSelect: (date: Date) => void;
}
export default function TimePicker(props: TimePickerProps) {
  const { value, onSelect } = props;
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);
  const hourRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const minuteRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleHourSelect = (hour: number) => {
    setHour(hour);
  };
  const handleMinuteSelect = (minute: number) => {
    if (!value) return;
    setMinute(minute);

    onSelect(
      new Date(
        value.getFullYear(),
        value.getMonth(),
        value.getDate(),
        hour,
        minute
      )
    );
  };

  useEffect(() => {
    if (value) {
      const hour = value.getHours();
      const minute = value.getMinutes();
      setHour(hour);
      setMinute(minute);
      hourRefs.current[hour]?.scrollIntoView({
        block: "center",
        behavior: "auto",
      });

      minuteRefs.current[minute]?.scrollIntoView({
        block: "center",
        behavior: "auto",
      });
    }
  }, [value]);
  return (
    <StyledTimePicker>
      <p>Time</p>
      <div>
        <div>
          <p>Hour</p>
          <StyledTimeList disabled={!value}>
            {Array.from({ length: 24 }).map((_, index) => (
              <StyledTimeButton
                key={index}
                ref={(el) => {
                  hourRefs.current[index] = el;
                }}
                disabled={!value}
                onClick={() => handleHourSelect(index)}
                isSelected={hour === index}
              >
                <p>{index.toString().padStart(2, "0")}</p>
              </StyledTimeButton>
            ))}
          </StyledTimeList>
        </div>
        <div>
          <p>Minute</p>
          <StyledTimeList disabled={!value}>
            {Array.from({ length: 60 }).map((_, index) => (
              <StyledTimeButton
                key={index}
                ref={(el) => {
                  minuteRefs.current[index] = el;
                }}
                disabled={!value}
                onClick={() => handleMinuteSelect(index)}
                isSelected={minute === index}
              >
                <p>{index.toString().padStart(2, "0")}</p>
              </StyledTimeButton>
            ))}
          </StyledTimeList>
        </div>
      </div>
    </StyledTimePicker>
  );
}

const StyledTimePicker = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.6rem;
  width: 10rem;
  user-select: none;
  margin: 0 0 0 2rem;
  height: 100%;
  > p {
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.6;
    color: ${(props) => props.theme.colors.neutrals900};
    text-align: center;
  }
  > div {
    ${normalBoxStyles};
    width: 100%;
    > div {
      ${columnBoxStyles};
      justify-content: flex-start;
      width: 50%;
      gap: 0.8rem;
      > p {
        font-size: 1.3rem;
        font-weight: 600;
        line-height: 1.6;
        color: ${(props) => props.theme.colors.neutrals900};
        text-align: center;
      }
    }
  }
`;
const StyledTimeList = styled.div<{ disabled: boolean }>`
  display: flex;
  flex-direction: column;
  max-height: 20.5rem;
  overflow-y: auto;
  gap: 0.4rem;
  padding: 0 0 0 0.3rem;
  ${({ disabled }) =>
    disabled &&
    css`
      pointer-events: none;
    `}
`;
const StyledTimeButton = styled.button<{ isSelected: boolean }>`
  width: 100%;
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 1.4;
  text-align: center;
  color: ${(props) => props.theme.colors.neutrals900};
  border-radius: 0.4rem;
  padding: 0.2rem 0rem;
  &:hover {
    background-color: ${(props) => props.theme.colors.neutrals100};
  }
  &:active {
    background-color: ${(props) => props.theme.colors.neutrals200};
  }
  &:disabled {
    color: ${(props) => props.theme.colors.neutrals500};
    background-color: transparent;
    font-weight: 400;
  }
  ${({ isSelected, theme }) =>
    isSelected &&
    css`
      background-color: ${theme.colors.primary500};
      color: ${theme.colors.white};
      font-weight: 600;
      &:hover {
        background-color: ${theme.colors.primary600};
      }
    `}
`;
