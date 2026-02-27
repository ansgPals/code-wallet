import styled from "@emotion/styled";
import { Link as RouterLink } from "react-router-dom";

import { normalBoxStyles } from "@/styles/modules";
import { type ButtonColor, type ButtonVariant, type LinkProps } from "@/types";
import { type ButtonSize } from "@/types";
import { BUTTON_FONTSIZE_CONFIG, BUTTON_PADDING_CONFIG } from "@/constants";

export default function Link(props: LinkProps) {
  const { variant, size, className, color, children, href } = props;

  return (
    <RouterLink to={href}>
      <StyledLink
        className={className}
        $variant={variant}
        $size={size}
        $color={color}
        $padding={BUTTON_PADDING_CONFIG[size]}
        $fontSize={BUTTON_FONTSIZE_CONFIG[size]}
      >
        {children}
      </StyledLink>
    </RouterLink>
  );
}

const StyledLink = styled.span<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $color: ButtonColor;
  $padding: string;
  $fontSize: string;
}>`
  ${normalBoxStyles};
  text-decoration: none;
  letter-spacing: -0.02rem;
  font-weight: ${(props) =>
    props.$size === "extraLarge" || props.$size === "huge"
      ? "700"
      : props.$size === "medium" || props.$size === "large"
        ? "600"
        : "400"};
  cursor: pointer;

  font-size: ${({ $fontSize }) => $fontSize};
  border-radius: ${({ $size }) =>
    $size === "huge" ? "0.8rem" : $size === "extraLarge" ? "0.6rem" : "0.4rem"};
  padding: ${({ $padding }) => $padding};

  background-color: ${({ theme, $color, $variant }) =>
    $variant === "filled"
      ? theme.colors[`${$color}500` as keyof typeof theme.colors]
      : $variant === "text"
        ? theme.colors[`${$color}50` as keyof typeof theme.colors]
        : "transparent"};

  border: ${({ theme, $color, $variant }) =>
    $variant === "outlined"
      ? `0.1rem solid ${
          theme.colors[`${$color}500` as keyof typeof theme.colors]
        }`
      : "unset"};

  color: ${({ theme, $color, $variant }) =>
    $variant === "filled"
      ? theme.colors.white
      : theme.colors[`${$color}500` as keyof typeof theme.colors]};

  &:hover {
    background-color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors[`${$color}600` as keyof typeof theme.colors]
        : theme.colors[`${$color}Op01` as keyof typeof theme.colors]};

    border: 0.1rem solid
      ${({ theme, $color, $variant }) =>
        $variant === "outlined"
          ? theme.colors[`${$color}600` as keyof typeof theme.colors]
          : "unset"};

    color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors.white
        : theme.colors[`${$color}600` as keyof typeof theme.colors]};
  }
  &:active {
    background-color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors[`${$color}700` as keyof typeof theme.colors]
        : theme.colors[`${$color}Po02` as keyof typeof theme.colors]};

    border: 0.1rem solid
      ${({ theme, $color, $variant }) =>
        $variant === "outlined"
          ? theme.colors[`${$color}700` as keyof typeof theme.colors]
          : "unset"};

    color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors.white
        : theme.colors[`${$color}700` as keyof typeof theme.colors]};
  }
`;
