import { StyledCommonWrapper } from "@/styles/commons";
import { centerColumnBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import Link from "@/components/commons/Link";

export default function Chart() {
  return (
    <Wrap>
      <p>404 Not Found</p>
      <p>존재하지 않는 페이지입니다.</p>
      <Link variant="filled" color="primary" size="large" href="/">
        Main Page 로 이동
      </Link>
    </Wrap>
  );
}

const Wrap = styled(StyledCommonWrapper)`
  ${centerColumnBoxStyles};
  gap: 2.4rem;
  width: 100%;
  height: 100%;

  > p {
    font-size: 2.4rem;
    font-weight: 500;
    color: ${(props) => props.theme.colors.neutrals700};
    text-align: center;
  }
`;
