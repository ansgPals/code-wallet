import ExpressionEditor from "@/components/expresstionEditor";
import { normalBoxStyles, spaceBetweenBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import Button from "@/components/commons/Button";
import { useState } from "react";
import { IconInfoCircle } from "@tabler/icons-react";
import _ from "lodash";
import { DEBOUNCE_CLICK_OPTIONS, DEBOUNCE_TIME } from "@/constants/names";
import { useToast } from "@/hooks";
import { StyledCommonWrapper } from "@/styles/commons";

export default function CalculationPage() {
  const initialValue = "";
  const toast = useToast();
  const [value, setValue] = useState("");
  const [isError, setIsError] = useState(false);

  const onChange = (value: string) => {
    setValue(value);
  };

  const onError = (hassError: boolean) => {
    setIsError(hassError);
  };

  const handleClose = async () => {};

  const handleSubmit = _.debounce(
    () => {
      console.log(value);
      toast.success("계산태그가 등록되었습니다.");
    },
    DEBOUNCE_TIME,
    DEBOUNCE_CLICK_OPTIONS
  );

  return (
    <StyledCalculationTagExpressionModalWrapper>
      <ExpressionEditor
        initialValue={initialValue}
        onError={onError}
        onChange={onChange}
        errorMessage={"수식이 올바르지 않습니다."}
        placeholder="수식을 입력하세요"
      />
      <StyledButtonWrapper>
        <p>
          <IconInfoCircle size={20} />
          채널 또는 디바이스를 검색한 후, 태그를 클릭하여 수식에 추가하세요.
        </p>
        <div>
          <Button
            variant="outlined"
            size="medium"
            color="primary"
            onClick={handleClose}
          >
            취소
          </Button>
          <Button
            variant="filled"
            size="medium"
            color="primary"
            disabled={isError}
            onClick={handleSubmit}
          >
            수식작성 완료
          </Button>
        </div>
      </StyledButtonWrapper>
    </StyledCalculationTagExpressionModalWrapper>
  );
}
const StyledCalculationTagExpressionModalWrapper = styled(StyledCommonWrapper)`
  flex: 1;
  width: 100%;
  padding: 2rem;
`;
const StyledButtonWrapper = styled.div`
  ${spaceBetweenBoxStyles};
  margin-top: 2rem;
  width: 100%;
  > div {
    ${normalBoxStyles};
    gap: 1rem;
  }
  > p {
    ${normalBoxStyles};
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 140%;
    letter-spacing: -0.02rem;
    color: ${({ theme }) => theme.colors.neutrals600};
    > svg {
      stroke: ${({ theme }) => theme.colors.neutrals600};
      stroke-width: 0.15rem;
      margin: 0 0.4rem 0 0;
    }
  }
`;
