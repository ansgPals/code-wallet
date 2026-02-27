import styled from "@emotion/styled";

import { IconCat, IconChecks, IconChevronRight } from "@/assets/icons";

import { normalBoxStyles } from "@/styles/modules";
import type { CatStepProps } from "@/types";

export default function CatStep(props: CatStepProps) {
  const { currentStep, totalSteps } = props;
  return (
    <StyledStepCatIndicator>
      {totalSteps.map((step, index) => (
        <StyledCatIndicatorItem
          key={index}
          isCompleted={index + 1 < currentStep}
          isCurrent={index + 1 === currentStep}
        >
          {index + 1 < currentStep ? (
            <IconChecks size={16} />
          ) : (
            <IconCat size={16} />
          )}
          <p>{step}</p>
          {index !== totalSteps.length - 1 && <IconChevronRight size={16} />}
        </StyledCatIndicatorItem>
      ))}
    </StyledStepCatIndicator>
  );
}

const StyledCatIndicatorItem = styled.div<{
  isCompleted: boolean;
  isCurrent: boolean;
}>`
  ${normalBoxStyles};
  > svg {
    &:first-of-type {
      margin-right: 0.8rem;
      stroke: ${(props) =>
        props.isCompleted
          ? props.theme.colors.success500
          : props.isCurrent
            ? props.theme.colors.primary500
            : props.theme.colors.neutrals500};
    }

    &:nth-of-type(2) {
      margin: 0 1.2rem;
    }
  }
  > p {
    font-size: 1.4rem;
    font-weight: 500;
    color: ${(props) =>
      props.isCompleted
        ? props.theme.colors.success500
        : props.isCurrent
          ? props.theme.colors.primary500
          : props.theme.colors.neutrals500};
    line-height: 1.5;
  }
`;
const StyledStepCatIndicator = styled.div`
  width: fit-content;
  ${normalBoxStyles};
  padding: 0.8rem 1.2rem;
  border-radius: 0.2rem;
  background-color: ${(props) => props.theme.colors.neutrals100};
`;
