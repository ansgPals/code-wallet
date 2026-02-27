import styled from "@emotion/styled";
import { IconCircleCheckFilled } from "@/assets/icons";
import type { ColumnRowStepProps } from "@/types";

export default function RowStep(props: ColumnRowStepProps) {
  const { currentStep, totalSteps, hasError } = props;
  const renderIcon = ({
    isCurrent,
    isCompleted,
  }: {
    isCurrent: boolean;
    isCompleted: boolean;
  }) => {
    if (isCompleted) {
      return <IconCircleCheckFilled size={16} />;
    } else {
      return <StyledCircleIcon isCurrent={isCurrent} hasError={!!hasError} />;
    }
  };

  return (
    <StyledStepIndicator>
      {totalSteps.map((step, index) => (
        <StyledIndicatorItem
          hasError={!!hasError}
          key={index}
          isCompleted={index + 1 < currentStep}
          isCurrent={index + 1 === currentStep}
          isPrevious={index + 1 < currentStep}
          totalCount={totalSteps.length}
        >
          <StyledIconWrapper hasError={!!hasError}>
            {renderIcon({
              isCurrent: index + 1 === currentStep,
              isCompleted: index + 1 < currentStep,
            })}
          </StyledIconWrapper>
          <div>
            <h3>{step.label}</h3>
            {step.description && <p>{step.description}</p>}
          </div>
        </StyledIndicatorItem>
      ))}
    </StyledStepIndicator>
  );
}

const StyledStepIndicator = styled.div`
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: flex-start;
  justify-content: center;
`;

const StyledIndicatorItem = styled.div<{
  isCompleted: boolean;
  isCurrent: boolean;
  isPrevious: boolean;
  totalCount: number;
  hasError: boolean;
}>`
  display: flex;
  flex-direction: column;

  justify-content: center;
  align-items: center;

  z-index: 0;
  width: calc(100% / ${(props) => props.totalCount ?? 1});

  padding: 0 1rem;
  position: relative;

  > svg {
    flex-shrink: 0;
    > path {
      fill: ${(props) =>
        props.hasError
          ? props.theme.colors.error500
          : props.theme.colors.primary500};
    }
  }

  > div {
    > h3 {
      margin: 0 0 0.6rem 0;
      font-size: 1.4rem;
      color: ${(props) =>
        props.isCompleted
          ? props.theme.colors.neutrals950
          : props.theme.colors.neutrals700};
      font-weight: 500;
      line-height: 1.5;
      white-space: pre-line;
      text-align: center;
      word-wrap: break-word;
      break-word: break-all;
    }
    > p {
      font-size: 1.2rem;
      color: ${(props) => props.theme.colors.neutrals700};
      font-weight: 400;
      line-height: 1.4;
      white-space: pre-line;
      text-align: center;
      word-wrap: break-word;
      break-word: break-all;
    }
  }
  &:last-of-type {
    > div > h3 {
      color: ${(props) =>
        props.hasError
          ? props.theme.colors.error500
          : props.theme.colors.neutrals950};
    }
  }
  &:not(:last-of-type) {
    padding: 0;
  }

  &:not(:last-of-type)::after {
    content: "";
    display: block;
    position: absolute;
    top: 0.8rem;
    right: calc(-50% + 0.5rem);
    width: calc(100% - 1rem);
    height: 0.1rem;
    background-color: ${(props) =>
      props.isPrevious
        ? props.hasError
          ? props.theme.colors.error500
          : props.theme.colors.primary500
        : props.theme.colors.neutrals300};
  }
`;

const StyledCircleIcon = styled.div<{ isCurrent: boolean; hasError: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  aspect-ratio: 1 / 1;
  width: 1.67rem;
  height: 1.67rem;
  border-radius: 50%;
  border: 0.4rem solid
    ${(props) =>
      props.isCurrent
        ? props.hasError
          ? props.theme.colors.error500
          : props.theme.colors.primary500
        : props.theme.colors.neutrals500};
  box-sizing: border-box;
  box-shadow:
    0 0.1rem 0.3rem 0 rgba(18, 18, 23, 0.1),
    0 0.1rem 0.2rem 0 rgba(18, 18, 23, 0.06);

  &::before {
    content: "";
    display: block;
    position: static;
    width: 0.87rem;
    height: 0.87rem;
    border-radius: 50%;
    background-color: ${(props) => props.theme.colors.white};
  }
`;

const StyledIconWrapper = styled.div<{ hasError: boolean }>`
  z-index: 1;
  position: relative;
  > svg {
    stroke: ${(props) =>
      props.hasError
        ? props.theme.colors.error500
        : props.theme.colors.primary500};
  }
`;
