import styled from "@emotion/styled";

import { centerBoxStyles, normalBoxStyles } from "@/styles/modules";

interface CheckBoxProps {
  size: "small" | "medium" | "large";
  label?: string;
  isChecked: boolean;
  onChange?: (checked: boolean) => void;
  name?: string;
  disabled?: boolean;
}
export default function CheckBox(props: CheckBoxProps) {
  const { size, label, isChecked, onChange, name, disabled = false } = props;

  const handleClick = () => {
    if (!disabled) {
      onChange?.(!isChecked);
    }
  };

  const getSize = () => {
    switch (size) {
      case "small":
        return 1.6;
      case "medium":
        return 2;
      case "large":
        return 2.4;
    }
  };

  return (
    <StyledCheckBoxContainer>
      <StyledHiddenInput
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onChange?.(e.target.checked)}
        name={name}
        disabled={disabled}
      />
      <StyledCustomCheckBox
        width={getSize()}
        height={getSize()}
        size={size}
        checked={isChecked}
        disabled={disabled}
        onClick={handleClick}
      >
        {isChecked && (
          <img
            src={
              disabled ? "/icon/disabled-check.svg" : "/icon/white-check.svg"
            }
            alt="check"
            style={{
              width: `${getSize() - 0.4}rem`,
              height: `${getSize() - 0.4}rem`,
            }}
          />
        )}
      </StyledCustomCheckBox>
      {label && (
        <StyledLabel size={size} onClick={handleClick} disabled={disabled}>
          {label}
        </StyledLabel>
      )}
    </StyledCheckBoxContainer>
  );
}
const StyledCheckBoxContainer = styled.div`
  ${normalBoxStyles}
`;

const StyledHiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

const StyledCustomCheckBox = styled.div<{
  width: number;
  height: number;
  checked: boolean;
  size: "small" | "medium" | "large";
  disabled?: boolean;
}>`
  ${centerBoxStyles};
  width: ${({ width }) => width}rem;
  height: ${({ height }) => height}rem;
  border-radius: ${({ size }) =>
    size === "small" ? "0.4rem" : size === "medium" ? "0.5rem" : "0.6rem"};
  border: 0.2rem solid
    ${({ disabled, theme, checked }) =>
      disabled
        ? theme.colors.neutrals300
        : checked
          ? theme.colors.primary500
          : theme.colors.neutrals400};
  background-color: ${({ disabled, theme, checked }) =>
    disabled
      ? theme.colors.neutrals100
      : checked
        ? theme.colors.primary500
        : theme.colors.white};

  transition: all 0.2s ease;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};

  &:hover {
    border-color: ${({ disabled, theme, checked }) =>
      disabled
        ? theme.colors.neutrals300
        : checked
          ? theme.colors.primary700
          : theme.colors.primary500};
  }
`;

const StyledLabel = styled.label<{
  size: "small" | "medium" | "large";
  disabled?: boolean;
}>`
  margin-left: 0.8rem;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  user-select: none;
  font-size: ${({ size }) => {
    switch (size) {
      case "small":
        return "1.2rem";
      case "medium":
        return "1.4rem";
      case "large":
        return "1.6rem";
    }
  }};
  font-weight: 500;
  color: ${({ theme, disabled }) =>
    disabled ? theme.colors.neutrals200 : theme.colors.black};
  line-height: 1.4;
`;
