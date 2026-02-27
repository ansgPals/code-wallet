import { useCallback, useEffect, useRef, useState } from "react";

import { css } from "@emotion/react";
import styled from "@emotion/styled";

import { useOutsideClick } from "@/hooks";
import {
  columnBoxStyles,
  normalBoxStyles,
  spaceBetweenBoxStyles,
} from "@/styles/modules";
import type { HelperTextColor, HelperTextIcon, LabelValue } from "@/types";
import Portal from "@/components/commons/Portal";
import {
  IconChevronDown,
  IconCircleCheckFilled,
  IconExclamationCircle,
  IconExclamationCircleFilled,
} from "@tabler/icons-react";

interface DropdownProps {
  label?: string;
  isRequired?: boolean;
  helperText?: {
    text: string;
    icon: HelperTextIcon;
    color: HelperTextColor;
  };
  options: LabelValue[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  width?: string;
  optionsWidth?: string;
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  isError?: boolean;
}

export default function Dropdown(props: DropdownProps) {
  const {
    label,
    isRequired,
    helperText,
    options,
    value,
    onChange,
    placeholder = "선택하세요",
    width,
    optionsWidth,
    disabled,
    size,
    isError,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const selectButtonRef = useRef<HTMLButtonElement | null>(null);
  const [optionsPosition, setOptionsPosition] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
  }>({ left: 0, width: 0 });
  const addOutsideAlertRef = useOutsideClick<HTMLElement>(() =>
    setIsOpen(false)
  );

  const selectedOption = options.find((option) => option.value === value);

  const OPTIONS_MAX_HEIGHT = 200; // 20rem
  const GAP = 4;

  const updateOptionsPosition = useCallback(() => {
    const button = selectButtonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - GAP;
    const openUpward = spaceBelow < OPTIONS_MAX_HEIGHT;
    setOptionsPosition({
      top: openUpward ? undefined : rect.bottom + GAP,
      bottom: openUpward ? window.innerHeight - rect.top + GAP : undefined,
      left: rect.left,
      width: rect.width,
    });
  }, []);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isOpen) {
      updateOptionsPosition();
    }
    setIsOpen(!isOpen);
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    updateOptionsPosition();
    window.addEventListener("resize", updateOptionsPosition);
    window.addEventListener("scroll", updateOptionsPosition, true);
    return () => {
      window.removeEventListener("resize", updateOptionsPosition);
      window.removeEventListener("scroll", updateOptionsPosition, true);
    };
  }, [isOpen, updateOptionsPosition]);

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

  const svgSize =
    size === "large" ? "2.4rem" : size === "medium" ? "2.2rem" : "2rem";

  return (
    <StyledDropdownWrapper width={width}>
      {label && (
        <StyledDropdownLabel>
          {label}
          {isRequired && <span>*</span>}
        </StyledDropdownLabel>
      )}
      <StyledDropdownContainer ref={addOutsideAlertRef}>
        <StyledSelectButton
          ref={selectButtonRef}
          onClick={handleToggle}
          onMouseDown={(e) => {
            e.preventDefault();
          }}
          hasValue={!!selectedOption?.label}
          isOpen={isOpen}
          size={size}
          disabled={disabled}
          isError={isError}
        >
          <span>{selectedOption?.label || placeholder}</span>
          <IconChevronDown
            width={svgSize}
            height={svgSize}
            preserveAspectRatio="xMidYMid slice"
          />
        </StyledSelectButton>
      </StyledDropdownContainer>
      {isOpen && (
        <Portal>
          <StyledOptionsList
            ref={addOutsideAlertRef}
            width={optionsWidth}
            style={{
              ...(optionsPosition.bottom != null
                ? { top: "auto", bottom: optionsPosition.bottom }
                : { top: optionsPosition.top ?? 0 }),
              left: optionsPosition.left,
              width: optionsWidth ?? `${optionsPosition.width}px`,
            }}
          >
            {options.length > 0 ? (
              options.map((option) => (
                <StyledOption
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  isSelected={option.value === value}
                >
                  {option.label}
                </StyledOption>
              ))
            ) : (
              <StyledEmptyOption>
                <span>선택할 값이 존재하지 않습니다.</span>
              </StyledEmptyOption>
            )}
          </StyledOptionsList>
        </Portal>
      )}
      {hasHelperText && (
        <StyledBottom>
          <StyledHelperText color={helperText.color}>
            {renderHelperTextIcon()}
            {helperText.text}
          </StyledHelperText>
        </StyledBottom>
      )}
    </StyledDropdownWrapper>
  );
}
const StyledEmptyOption = styled.li`
  padding: 0.6rem 0.8rem;
  font-size: 1.2rem;
  width: 100%;
  height: 5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: ${(props) => props.theme.colors.neutrals600};
`;
export const StyledDropdownWrapper = styled.div<{ width?: string }>`
  ${columnBoxStyles};
  width: ${(props) => (props.width ? props.width : "100%")};
  position: relative;
`;
const StyledDropdownLabel = styled.label`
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
const StyledDropdownContainer = styled.div`
  position: relative;
  width: 100%;
  // 드래그 안되도록
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
`;

const StyledSelectButton = styled.button<{
  isOpen: boolean;
  hasValue: boolean;
  size?: "small" | "medium" | "large";
  isError?: boolean;
}>`
  ${normalBoxStyles};
  width: 100%;
  padding: 0.7rem 1.2rem;
  background-color: ${(props) => props.theme.colors.white};
  border: 0.1rem solid
    ${(props) =>
      props.isError
        ? props.theme.colors.error500
        : props.isOpen
          ? props.theme.colors.primary500
          : props.theme.colors.neutrals400};
  border-radius: 0.4rem;
  font-size: ${({ size }) => {
    switch (size) {
      case "large":
        return "1.6rem";
      default:
        return "1.4rem";
    }
  }};
  height: ${({ size }) => {
    switch (size) {
      case "small":
        return "3.4rem";
      case "medium":
        return "3.8rem";
      case "large":
        return "4.8rem";
    }
  }};
  font-weight: 500;
  line-height: 140%;
  letter-spacing: -0.02rem;
  color: ${(props) =>
    props.hasValue
      ? props.theme.colors.neutrals900
      : props.theme.colors.neutrals400};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => props.theme.colors.neutrals500};

    > svg {
      stroke: ${(props) => props.theme.colors.neutrals500};
    }
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary500};
  }

  > span {
    text-align: left;
    flex: 1;
  }
  ${(props) =>
    props.disabled &&
    css`
      cursor: default;
      background-color: ${props.theme.colors.neutrals50};
      border-color: ${props.theme.colors.neutrals100};

      &:hover {
        border-color: ${props.theme.colors.neutrals100};
        > svg {
          stroke: ${props.theme.colors.neutrals400};
        }
      }
      > span {
        color: ${props.theme.colors.neutrals200};
      }
      &:focus {
        border-color: ${props.theme.colors.neutrals100};
      }
    `}

  > svg {
    transform: ${(props) => (props.isOpen ? "rotate(180deg)" : "rotate(0)")};
    transition: transform 0.2s;
    stroke: ${(props) =>
      props.isOpen
        ? props.theme.colors.primary500
        : props.theme.colors.neutrals400};
  }
`;

const StyledOptionsList = styled.ul<{ width?: string }>`
  position: fixed;
  top: 0;
  left: 0;
  width: ${(props) => (props.width ? props.width : "auto")};
  background-color: ${(props) => props.theme.colors.white};
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals100};
  border-radius: 0.4rem;
  box-shadow: 0 8px 11px -3px rgba(0, 0, 0, 0.08);
  max-height: 20rem;
  overflow-y: auto;
  z-index: 400;
  margin: 0;
  padding: 0.4rem;
  list-style: none;

  // 드래그 안되도록
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
`;

const StyledOption = styled.li<{ isSelected: boolean }>`
  padding: 0.6rem 0.8rem;
  font-size: 1.4rem;
  color: ${(props) => props.theme.colors.neutrals800};
  background-color: ${(props) =>
    props.isSelected ? props.theme.colors.primary50 : "transparent"};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.colors.neutrals100};
  }

  &:first-of-type {
    border-radius: 0.6rem 0.6rem 0 0;
  }

  &:last-of-type {
    border-radius: 0 0 0.6rem 0.6rem;
  }
`;
const StyledBottom = styled.div`
  ${spaceBetweenBoxStyles};
  margin: 0.4rem 0 0 0;
`;
const StyledHelperText = styled.div<{
  color: "neturals" | "error" | "primary";
}>`
  ${normalBoxStyles};
  margin: 0.2rem 0 0 0;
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
