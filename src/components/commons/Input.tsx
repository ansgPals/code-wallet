import styled from "@emotion/styled";

import {
  columnBoxStyles,
  normalBoxStyles,
  spaceBetweenBoxStyles,
} from "@/styles/modules";
import { type InputProps } from "@/types";
import {
  IconCircleCheckFilled,
  IconExclamationCircle,
  IconExclamationCircleFilled,
} from "@/assets/icons";

export default function Input(props: InputProps) {
  const {
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    onFocus,
    onKeyDown,
    onKeyUp,
    onClick,
    className,
    readOnly,
    disabled,
    width,
    unit,
    isError,
    isRequired = false,
    helperText,
    maxLength,
    name,
    type,
    wrapperRef,
    icon,
  } = props;

  const renderHelperTextIcon = () => {
    if (!helperText) return null;
    switch (helperText.icon) {
      case "alert":
        return <IconExclamationCircle size={20} />;
      case "check":
        return <IconCircleCheckFilled className="filled-icon" size={20} />;
      case "alert-filled":
        return (
          <IconExclamationCircleFilled className="filled-icon" size={20} />
        );
    }
  };
  const hasHelperText = !!helperText?.text?.length;
  return (
    <StyledInputWrapper width={width} ref={wrapperRef}>
      {label && (
        <StyledInputLabel>
          {label}
          {isRequired && <span>*</span>}
        </StyledInputLabel>
      )}
      <StyledInputContainer unit={unit}>
        <StyledInput
          placeholder={placeholder}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onClick={onClick}
          name={name}
          className={className}
          readOnly={readOnly}
          disabled={disabled}
          hasUnit={!!unit}
          isError={isError}
          maxLength={maxLength}
          type={type}
        />{" "}
        {icon && icon}
      </StyledInputContainer>
      {(maxLength || hasHelperText) && (
        <StyledBottom className="input-bottom-container">
          {hasHelperText ? (
            <StyledHelperText color={helperText.color}>
              {renderHelperTextIcon()}
              {helperText.text}
            </StyledHelperText>
          ) : (
            <span />
          )}

          <StyledMaxLength>
            {maxLength ? `${value.length}/${maxLength}` : ""}
          </StyledMaxLength>
        </StyledBottom>
      )}
    </StyledInputWrapper>
  );
}
const StyledMaxLength = styled.p`
  margin: 0.5rem 0 0 0;
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 140%;
  letter-spacing: -0.02rem;
  color: ${(props) => props.theme.colors.neutrals400};
`;
const StyledBottom = styled.div`
  ${spaceBetweenBoxStyles};
`;
const StyledHelperText = styled.div<{
  color: "neturals" | "error" | "primary";
}>`
  ${normalBoxStyles};
  margin: 0.5rem 0 0 0;
  color: ${(props) =>
    props.theme.colors[`${props.color}500` as keyof typeof props.theme.colors]};
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 140%;
  letter-spacing: -0.02rem;
  > svg {
    margin: 0 0.4rem 0 0;

    stroke: ${(props) =>
      props.theme.colors[
        `${props.color}500` as keyof typeof props.theme.colors
      ]};
    &.filled-icon {
      stroke: unset;
    }
  }
`;
export const StyledInputWrapper = styled.div<{ width?: string }>`
  ${columnBoxStyles};
  width: ${(props) => (props.width ? props.width : "100%")};
  position: relative;
`;
const StyledInputLabel = styled.label`
  margin: 0 0 0.4rem 0;
  color: ${(props) => props.theme.colors.black};
  font-size: 1.4rem;
  font-weight: 500;
  line-height: 140%;
  letter-spacing: -0.02rem;
  > span {
    color: ${(props) => props.theme.colors.error500};
    margin: 0 0 0 0.4rem;
  }
`;

const StyledInputContainer = styled.div<{ unit?: string }>`
  position: relative;
  width: 100%;
  > svg {
    position: absolute;
    right: 1.2rem;
    top: 50%;
    transform: translateY(-50%);
  }
  ${(props) =>
    props.unit &&
    `
    &::after {
      content: "${props.unit}";
      position: absolute;
      right: 1.2rem;
      top: 50%;
      transform: translateY(-50%);
      color: ${props.theme.colors.neutrals700};
      font-size: 1.4rem;
      font-weight: 400;
      line-height: 140%;
      letter-spacing: -0.02rem;
      pointer-events: none;
    }
  `}
`;

const StyledInput = styled.input<{
  hasUnit?: boolean;
  isError?: boolean;
}>`
  width: 100%;
  height: 3.4rem;
  padding: 0.5rem ${(props) => (props.hasUnit ? "4rem" : "1.2rem")} 0.5rem
    1.2rem;
  border: 0.1rem solid
    ${(props) =>
      props.isError
        ? props.theme.colors.error500
        : props.theme.colors.neutrals400};
  font-size: 1.4rem;
  font-weight: 500;
  line-height: 140%;
  letter-spacing: -0.02rem;
  border-radius: 0.4rem;
  color: ${(props) => props.theme.colors.gray950};
  background-color: ${(props) => props.theme.colors.white};
  outline: unset;
  &::placeholder {
    color: ${(props) => props.theme.colors.neutrals400};
  }
  &:hover {
    border: 0.1rem solid
      ${(props) =>
        props.isError
          ? props.theme.colors.error500
          : props.theme.colors.neutrals600};
  }
  &:focus {
    border: 0.1rem solid
      ${(props) =>
        props.isError
          ? props.theme.colors.error500
          : props.theme.colors.primary500};
  }
  &:disabled {
    color: ${({ theme }) => theme.colors.neutrals400};
    background-color: ${({ theme }) => theme.colors.neutrals50};
    &::placeholder {
      color: ${({ theme }) => theme.colors.neutrals200};
    }
    border: 1px solid transparent;
  }
`;
