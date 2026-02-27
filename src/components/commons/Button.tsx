import styled from "@emotion/styled";

import { centerBoxStyles } from "@/styles/modules";
import { type ButtonColor, type ButtonSize, type ButtonVariant } from "@/types";
import { type ButtonProps } from "@/types";
import { BUTTON_FONTSIZE_CONFIG, BUTTON_PADDING_CONFIG } from "@/constants";

export default function Button(props: ButtonProps) {
  const {
    variant,
    size,
    onClick,
    disabled,
    className,
    color,
    children,
    width,
    type,
    form,
  } = props;

  return (
    <StyledButton
      className={className}
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(e);
      }}
      type={type}
      $variant={variant}
      $size={size}
      $color={color}
      $padding={BUTTON_PADDING_CONFIG[size]}
      $fontSize={BUTTON_FONTSIZE_CONFIG[size]}
      disabled={disabled}
      $width={width}
      form={form}
    >
      {children}
    </StyledButton>
  );
}

export const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $color: ButtonColor;
  $padding: string;
  $fontSize: string;
  $width?: string;
}>`
  ${centerBoxStyles};
  user-select: none;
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
  width: ${({ $width }) => $width || "fit-content"};
  background-color: ${({ theme, $color, $variant }) => {
    switch ($variant) {
      case "filled":
        return theme.colors[`${$color}500` as keyof typeof theme.colors];
      case "text":
        return theme.colors[`${$color}50` as keyof typeof theme.colors];
      default:
        return "transparent";
    }
  }};
  text-align: center;

  border: ${({ theme, $color, $variant }) =>
    $variant === "outlined"
      ? `0.1rem solid ${
          theme.colors[`${$color}500` as keyof typeof theme.colors]
        }`
      : "0.1rem solid transparent"};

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
          : "0.1rem solid transparent"};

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
          : "0.1rem solid transparent"};

    color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors.white
        : theme.colors[`${$color}700` as keyof typeof theme.colors]};
  }

  &:disabled {
    cursor: default;
    background-color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors[`${$color}100` as keyof typeof theme.colors]
        : "0.1rem solid transparent"};

    border: ${({ theme, $color, $variant }) =>
      $variant === "outlined"
        ? `0.1rem solid${
            theme.colors[`${$color}200` as keyof typeof theme.colors]
          }`
        : "0.1rem solid transparent"};

    color: ${({ theme, $color, $variant }) =>
      $variant === "filled"
        ? theme.colors.white
        : theme.colors[`${$color}200` as keyof typeof theme.colors]};
  }
`;
