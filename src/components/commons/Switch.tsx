import { SWITCH_SIZE_CONFIG } from "@/constants";
import { StyledCommonLabel } from "@/styles/commons";
import { columnBoxStyles, normalBoxStyles } from "@/styles/modules";
import type { SwitchProps } from "@/types";
import styled from "@emotion/styled";

export default function Switch(props: SwitchProps) {
  const {
    isOn,
    onChange,
    onClick,
    size,
    name,
    label = "",
    isRequired = false,
    id,
  } = props;

  const switchId = id ?? name ?? `${label ?? ""}-switch`;

  return (
    <StyledSwitchWrapper>
      {label && (
        <StyledCommonLabel htmlFor={switchId}>
          {label}
          {isRequired && <span>*</span>}
        </StyledCommonLabel>
      )}

      <StyledSwitch
        isOn={isOn}
        $size={size}
        onClick={(e) => {
          onClick?.(e);
          onChange(!isOn);
        }}
      >
        <input
          type="checkbox"
          name={switchId}
          checked={isOn}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>{isOn ? "ON" : "OFF"}</span>
      </StyledSwitch>
    </StyledSwitchWrapper>
  );
}
const StyledSwitchWrapper = styled.div`
  ${columnBoxStyles};
`;
const StyledSwitch = styled.button<{
  isOn: boolean;
  $size: "small" | "medium" | "large";
}>`
  > input {
    display: none;
  }
  ${normalBoxStyles};
  border: unset;
  position: relative;
  cursor: pointer;
  width: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].width};
  height: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].height};
  padding: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].padding};
  border-radius: 99.9rem;
  background-color: ${({ isOn, theme }) =>
    isOn ? theme.colors.primary500 : theme.colors.neutrals300};
  transition: background-color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%)
      translateX(
        ${({ $size, isOn }) =>
          isOn
            ? `calc(${SWITCH_SIZE_CONFIG[$size].width} - 2 * ${SWITCH_SIZE_CONFIG[$size].thumbOffset} - ${SWITCH_SIZE_CONFIG[$size].thumbSize})`
            : "0"}
      );
    left: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].thumbOffset};
    right: unset;
    border-radius: 50%;
    width: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].thumbSize};
    height: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].thumbSize};
    filter: drop-shadow(0 4px 3px rgba(0, 0, 0, 0.1))
      drop-shadow(0 10px 8px rgba(0, 0, 0, 0.04));
    background-color: ${({ theme }) => theme.colors.white};
    transition: transform 0.2s ease;
  }

  > span {
    font-size: ${({ $size }) => SWITCH_SIZE_CONFIG[$size].fontSize};
    font-weight: 700;
    letter-spacing: -0.02rem;
    transition: text-align 0.2s ease;
    width: 100%;
    color: ${({ isOn, theme }) =>
      isOn ? theme.colors.white : theme.colors.neutrals400};
    text-align: ${({ isOn }) => (isOn ? "left" : "right")};
  }
`;
