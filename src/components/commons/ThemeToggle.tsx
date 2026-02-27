import { css } from "@emotion/react";
import styled from "@emotion/styled";

import { IconMoonStars, IconSun } from "@/assets/icons";

import { useThemeStore } from "@/store/themeStore";
import { centerBoxStyles, normalBoxStyles } from "@/styles/modules";
import type { ThemeMode } from "@/types";

interface ThemeToggltProps {
  mode: ThemeMode;
}
const ThemeToggle = (props: ThemeToggltProps) => {
  const { mode } = props;
  const { setTheme } = useThemeStore();

  return (
    <StyledThemeToggle>
      <StyledLightToggle
        onClick={() => {
          setTheme("light");
        }}
        isSeleted={mode === "light"}
      >
        <IconSun size={16} />
        <span>Light</span>
      </StyledLightToggle>
      <StyledDarkToggle
        onClick={() => {
          setTheme("dark");
        }}
        isSeleted={mode === "dark"}
      >
        <IconMoonStars size={16} />
        <span>Dark</span>
      </StyledDarkToggle>
    </StyledThemeToggle>
  );
};

const StyledThemeToggle = styled.div`
  background-color: ${(props) => props.theme.colors.light.neutrals100};
  padding: 0.2rem;
  border-radius: 100rem;
  width: 12.8rem;
  height: 2.9rem;

  ${normalBoxStyles};
`;

const StyledToggleItem = styled.button<{
  isLight?: boolean;
  isSeleted: boolean;
}>`
  width: 6.3rem;
  height: 2.5rem;
  border: unset;
  border-radius: 99.9rem;
  background-color: transparent;
  ${centerBoxStyles};
  cursor: pointer;
  > svg {
    margin: 0 0.4rem 0 0;
  }
  > span {
    font-size: 1.2rem;
    font-weight: 500;
    color: ${(props) => props.theme.colors.light.neutrals700};
    letter-spacing: -0.02rem;
  }
`;

const StyledLightToggle = styled(StyledToggleItem)`
  ${(props) =>
    props.isSeleted &&
    css`
      box-shadow:
        0 0.1rem 0.3rem 0 rgba(18, 18, 23, 0.1),
        0 0.1rem 0.2rem 0 rgba(18, 18, 23, 0.06);
      background-color: ${props.theme.colors.light.white};
    `}
  > svg {
    stroke: ${({ theme }) => theme.colors.light.neutrals700};
  }
`;
const StyledDarkToggle = styled(StyledToggleItem)`
  ${(props) =>
    props.isSeleted &&
    css`
      background-color: ${props.theme.colors.light.neutrals800};
      > span {
        color: ${props.theme.colors.light.white};
      }
      > svg {
        stroke: ${props.theme.colors.light.white} !important;
      }
    `}

  > svg {
    stroke: ${({ theme }) => theme.colors.light.neutrals700};
  }
`;
export default ThemeToggle;
