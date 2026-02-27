import { centerBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import { IconChevronLeft } from "@/assets/icons";

type ArrowVariant = "icon" | "text";
interface PaginationArrowButtonProps {
  direction: "prev" | "next";
  disabled?: boolean;
  variant?: ArrowVariant;
  size: "small" | "default";
  onClick: () => void;
  buttonText?: string;
}
export default function PaginationArrowButton(
  props: PaginationArrowButtonProps
) {
  const { direction, disabled, variant, size, onClick, buttonText } = props;

  if (variant === "text") {
    return (
      <StyledTextArrowButton
        $size={size}
        $isRight={direction === "next"}
        onClick={onClick}
        disabled={disabled}
      >
        {direction === "prev" && <IconChevronLeft />}
        <p>{buttonText ?? (direction === "prev" ? "이전" : "다음")}</p>
        {direction === "next" && <IconChevronLeft />}
      </StyledTextArrowButton>
    );
  }

  return (
    <StyledArrowButton
      $size={size}
      disabled={disabled}
      $isRight={direction === "next"}
      onClick={onClick}
    >
      <IconChevronLeft />
    </StyledArrowButton>
  );
}
const StyledArrowButton = styled.button<{
  $isRight: boolean;
  $size: "small" | "default";
}>`
  ${centerBoxStyles};
  border: 1px solid ${({ theme }) => theme.colors.neutrals300};
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: 0.4rem;
  width: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};
  height: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};
  > svg {
    transform: ${({ $isRight }) => ($isRight ? "rotate(180deg)" : "rotate(0)")};
    stroke: ${({ theme }) => theme.colors.neutrals500};
  }
`;

const StyledTextArrowButton = styled.button<{
  $isRight: boolean;
  $size: "small" | "default";
}>`
  ${centerBoxStyles};
  border: 1px solid ${({ theme }) => theme.colors.neutrals500};
  background-color: transparent;
  border-radius: 0.4rem;
  padding: ${({ $size }) =>
    $size === "small" ? "0.6rem 1rem" : "0.8rem 1rem"};
  > p {
    color: ${({ theme }) => theme.colors.neutrals700};
    padding: 0 0.4rem;
    font-size: 1.4rem;
    font-weight: 500;
    letter-spacing: -0.02rem;
  }
  > svg {
    transform: ${({ $isRight }) => ($isRight ? "rotate(180deg)" : "rotate(0)")};
    stroke: ${({ theme }) => theme.colors.neutrals500};
  }
`;
