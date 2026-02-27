import styled from "@emotion/styled";
import { IconCircleCheckFilled } from "@/assets/icons";
import type { ColumnRowStepProps } from "@/types";

export default function ColumnStep(props: ColumnRowStepProps) {
  const { currentStep, totalSteps } = props;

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
      return <StyledCircleIcon isCurrent={isCurrent} />;
    }
  };

  return (
    <StyledStepIndicator>
      {totalSteps.map((step, index) => (
        <StyledIndicatorItem
          key={index}
          isCompleted={index + 1 < currentStep}
          isCurrent={index + 1 === currentStep}
          isPrevious={index + 1 < currentStep}
          totalCount={totalSteps.length}
        >
          <StyledIconWrapper>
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
  flex-direction: column;
  align-items: center;
  justify-content: flex-star;
`;

const StyledIndicatorItem = styled.div<{
  isCompleted: boolean;
  isCurrent: boolean;
  isPrevious: boolean;
  totalCount: number;
}>`
  display: flex;
  flex-direction: row;

  justify-content: flex-start;
  align-items: flex-start;
  z-index: 0;
  width: 100%;
  position: relative;

  > svg {
    flex-shrink: 0;
    > path {
      fill: ${(props) => props.theme.colors.primary500};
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
      text-align: left;
      word-wrap: break-word;
      break-word: break-all;
    }
    > p {
      font-size: 1.2rem;
      color: ${(props) => props.theme.colors.neutrals700};
      font-weight: 400;
      line-height: 1.4;
      white-space: pre-line;
      text-align: left;
      word-wrap: break-word;
      break-word: break-all;
    }
  }
  &:not(:last-of-type) {
    padding: 0 0 3.4rem 0;
  }

  &:not(:last-of-type)::after {
    content: "";
    display: block;
    position: absolute;
    top: 1.6rem;
    right: unset;
    left: 0.7rem;
    width: 0.1rem;
    height: calc(100% - 1rem);
    background-color: ${(props) =>
      props.isPrevious
        ? props.theme.colors.primary500
        : props.theme.colors.neutrals300};
  }
`;

const StyledCircleIcon = styled.div<{ isCurrent: boolean }>`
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
        ? props.theme.colors.primary500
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

const StyledIconWrapper = styled.div`
  z-index: 1;
  position: relative;
  margin: 0.2rem 1rem 0 0;
  > svg {
    stroke: ${(props) => props.theme.colors.neutrals500};
  }
`;
