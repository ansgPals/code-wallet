import styled from "@emotion/styled";
import { IconMYEmptyFolder } from "@/assets/icons/custom";

export default function NoData(props: {
  title?: string;
  description?: string;
}) {
  const { title, description } = props;
  return (
    <>
      <StyledNoData>
        <IconMYEmptyFolder />
        <strong>{title ?? "데이터가 없습니다."}</strong>
        <span>{description ?? "조회된 데이터가 없습니다."}</span>
      </StyledNoData>
    </>
  );
}

const StyledNoData = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  > strong {
    margin-top: 0.8rem;
    font-size: 1.6rem;
    font-weight: 500;
    line-height: 1.5;
    color: ${(props) => props.theme.colors.neutrals800};
  }
  > span {
    font-size: 1.2rem;
    line-height: 1.4;
    color: ${(props) => props.theme.colors.neutrals500};
  }
`;
