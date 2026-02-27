import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

export default function Loading() {
  return (
    <>
      <StyledLoadingWrap>
        <StyledLoadingBox>
          <StyledLoading />
          <StyledTxt>Loading...</StyledTxt>
        </StyledLoadingBox>
      </StyledLoadingWrap>
    </>
  );
}

const StyledLoadingWrap = styled.div`
  position: absolute;
  top: 0 !important;
  left: 0 !important;
  width: 100%;
  height: 100%;
  z-index: 10;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${(props) => props.theme.colors.neutrals100};
    opacity: 0.6;
  }
`;
const StyledLoadingBox = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  text-align: center;
  transform: translate(-50%, -50%);
`;
const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;
const StyledLoading = styled.div`
  width: 4.8rem;
  height: 4.8rem;
  border: 0.5rem solid #dbe5f0;
  border-bottom-color: #21ad83;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: ${rotate} 1s linear infinite;
`;
const StyledTxt = styled.span`
  display: block;
  margin-top: 0.8rem;
  font-size: 1.6rem;
  font-weight: 500;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.neutrals800};
`;
