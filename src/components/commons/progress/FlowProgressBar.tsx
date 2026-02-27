import styled from "@emotion/styled";

interface FlowProgressBarProps {
  progress: number;
  width?: string;
}

export default function FlowProgressBar(props: FlowProgressBarProps) {
  const { progress, width } = props;
  return (
    <StyledFlowProgress width={width}>
      <StyledFlowProgressBar progress={progress} />
    </StyledFlowProgress>
  );
}
const StyledFlowProgress = styled.div<{ width?: string }>`
  width: ${(props) => (props.width ? props.width : "100%")};
  height: 0.3rem;
  background-color: ${(props) => props.theme.colors.gray200};
  border-radius: 0.2rem;
  margin-top: 0.5rem;
`;
const StyledFlowProgressBar = styled.div<{ progress: number }>`
  width: ${(props) => props.progress}%;
  height: 100%;
  background-color: ${(props) => props.theme.colors.info500};
  border-radius: 0.2rem;
  transition: width 0.3s ease;
`;
