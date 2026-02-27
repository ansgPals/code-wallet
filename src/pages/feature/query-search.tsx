import styled from "@emotion/styled";
import { StyledCommonWrapper } from "@/styles/commons";
import { columnBoxStyles, spaceBetweenBoxStyles } from "@/styles/modules";
import Pagination from "@/components/commons/Pagination";
import { useEffect, useState } from "react";
import Dropdown from "@/components/commons/Dropdown";
import Input from "@/components/commons/Input";
import Button from "@/components/commons/Button";

import { useSearchParams } from "react-router-dom";
import {
  PAGE,
  SIZE,
  KEYWORD,
  SORT_BY,
  ORDER,
  CREATED_AT,
  DESC,
  PAGE_SIZE_OPTIONS,
} from "@/constants";
import type { UpdateSearchParamsType } from "@/types/commons";

export default function QuerySearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get(PAGE) || 1);
  const size = Number(searchParams.get(SIZE)) || 5;
  const keyword = searchParams.get(KEYWORD) ?? "";
  const sortBy = searchParams.get(SORT_BY) ?? CREATED_AT;
  const order = searchParams.get(ORDER) ?? DESC;

  const [keywordInput, setKeywordInput] = useState(keyword ?? "");

  //   const { data } = useGetChannels({
  //     page: page,
  //     size: size,
  //     keyword: keyword || "",
  //     sortBy: sortBy,
  //     order: order,
  //   });

  const updateQuery = (next: UpdateSearchParamsType) => {
    setSearchParams({
      [PAGE]: String(next[PAGE] ?? page),
      [SIZE]: String(next[SIZE] ?? size),
      [KEYWORD]: next[KEYWORD] ?? keyword,
      [SORT_BY]: next[SORT_BY] ?? sortBy,
      [ORDER]: next[ORDER] ?? order,
    });
  };

  useEffect(() => {
    setKeywordInput(keyword ?? "");
  }, [keyword]);

  return (
    <StyledMainPage>
      <StyledBottomContent>
        <Input
          value={keywordInput || ""}
          width="40rem"
          placeholder="채널 검색"
          onChange={(e) => setKeywordInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              updateQuery({ keyword: keywordInput });
            }
          }}
        />
        <Button
          size="small"
          variant="filled"
          color="primary"
          width="10rem"
          onClick={() => updateQuery({ keyword: keywordInput })}
        >
          검색
        </Button>
        <Button
          size="small"
          variant="filled"
          color="primary"
          width="10rem"
          onClick={() => setSearchParams()}
        >
          초기화
        </Button>
      </StyledBottomContent>
      <Pagination
        currentPage={page}
        totalCount={145}
        pageSize={size}
        onPageChange={(page) => updateQuery({ page: page })}
      />
      <Dropdown
        options={PAGE_SIZE_OPTIONS}
        width="20rem"
        label="페이지 크기"
        value={String(size)}
        onChange={(value) => updateQuery({ size: Number(value) })}
      />
    </StyledMainPage>
  );
}

const StyledMainPage = styled(StyledCommonWrapper)`
  ${columnBoxStyles};
  padding: 2rem;
  width: 100%;
  height: 100%;
  row-gap: 1.5rem;
`;

const StyledBottomContent = styled.div`
  ${spaceBetweenBoxStyles};
  gap: 1rem;
  width: fit-content;
  > p {
    width: 100%;
    text-align: center;
    font-size: 1.4rem;
    color: ${(props) => props.theme.colors.neutrals700};
  }
`;
