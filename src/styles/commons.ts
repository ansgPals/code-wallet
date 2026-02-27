import styled from "@emotion/styled";

export const StyledCommonWrapper = styled.div`
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals200};
  background-color: ${(props) => props.theme.colors.white};
  border-radius: 1rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
`;

export const StyledCommonLabel = styled.label`
  margin: 0 0 0.4rem 0;
  color: ${({ theme }) => theme.colors.black};
  font-size: 1.4rem;
  font-weight: 500;
  line-height: 140%;
  letter-spacing: -0.02rem;
  > span {
    color: ${({ theme }) => theme.colors.error500};
    margin: 0 0 0 0.4rem;
  }
`;
