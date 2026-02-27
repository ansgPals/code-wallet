import {
  centerBoxStyles,
  normalBoxStyles,
  spaceBetweenBoxStyles,
} from "@/styles/modules";
import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import PaginationArrowButton from "@/components/commons/Pagination/PaginationArrowButton";
interface PaginationProps {
  currentPage: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  type?: "basic" | "number";
  size?: "small" | "default";
  showLastNumber?: boolean;
  showFirstNumber?: boolean;
  showButtonCount?: number;
  showTextArrow?: boolean;
  arrowVariant?: "icon" | "text";
  hasSearchInput?: boolean;
}

export default function Pagination(props: PaginationProps) {
  const {
    currentPage,
    totalCount,
    onPageChange,
    pageSize = 10,
    showButtonCount = 3,
    showLastNumber = true,
    showFirstNumber = true,
    size = "default",
    arrowVariant = "icon",
    type = "basic",
    hasSearchInput = false,
  } = props;

  // 현재 페이지 그룹의 시작 페이지
  const [startPage, setStartPage] = useState(1);
  const [searchPage, setSearchPage] = useState(currentPage);
  // 총 페이지 수
  const totalPages = Math.ceil(totalCount / pageSize);

  // 현재 페이지 그룹의 마지막 페이지
  const isLastGroup = startPage + showButtonCount - 1 >= totalPages;

  const handleSearchPage = () => {
    let targetPage = searchPage;
    if (searchPage < 1) {
      targetPage = 1;
    } else if (searchPage > totalPages) {
      targetPage = totalPages;
    }
    setSearchPage(Number(targetPage));
    onPageChange(Number(targetPage));
  };

  useEffect(() => {
    setStartPage(
      Math.floor((currentPage - 1) / showButtonCount) * showButtonCount + 1
    );
  }, [currentPage, totalPages, showButtonCount]);

  const renderSearchInput = () => (
    <StyledSearchInput>
      <input
        type="number"
        value={Number(searchPage)}
        onChange={(e) => setSearchPage(Number(e.target.value))}
        max={totalPages}
        min={1}
        name="page"
      />
      <p>/ {totalPages}</p>
      <PaginationArrowButton
        size={size}
        direction="next"
        variant={"text"}
        buttonText="이동"
        onClick={handleSearchPage}
      />
    </StyledSearchInput>
  );

  const renderDefault = () => (
    <StyledBasicPagination>
      <PaginationArrowButton
        size={size}
        disabled={startPage === 1}
        direction="prev"
        variant={arrowVariant}
        onClick={() => {
          const target = currentPage - showButtonCount;
          onPageChange(target < 1 ? 1 : target);
        }}
      />

      <StyledPageButtonContainer>
        {showFirstNumber && startPage !== 1 && (
          <>
            <StyledPageButton
              $size={size}
              onClick={() => {
                onPageChange(1);
              }}
              $isActive={currentPage === 1}
            >
              <span>{1}</span>
            </StyledPageButton>
            <StyledDot $size={size}>
              <span>...</span>
            </StyledDot>
          </>
        )}

        {Array.from({
          length: Math.min(showButtonCount, totalPages - startPage + 1),
        }).map((_, index) => (
          <StyledPageButton
            $size={size}
            key={startPage + index}
            onClick={() => onPageChange(startPage + index)}
            $isActive={currentPage === startPage + index}
          >
            <span>{startPage + index}</span>
          </StyledPageButton>
        ))}

        {showLastNumber && !isLastGroup && (
          <>
            <StyledDot $size={size}>
              <span>...</span>
            </StyledDot>
            <StyledPageButton
              $size={size}
              onClick={() => {
                onPageChange(totalPages);
              }}
              $isActive={currentPage === totalPages}
            >
              <span>{totalPages}</span>
            </StyledPageButton>
          </>
        )}
      </StyledPageButtonContainer>
      <PaginationArrowButton
        size={size}
        direction="next"
        variant={arrowVariant}
        disabled={startPage + showButtonCount > totalPages}
        onClick={() => {
          const target = startPage + showButtonCount;
          onPageChange(target > totalPages ? totalPages : target);
        }}
      />
    </StyledBasicPagination>
  );

  const renderNumber = () => (
    <StyledNumberPagination>
      <PaginationArrowButton
        size={size}
        direction="prev"
        variant={arrowVariant}
        disabled={currentPage === 1}
        onClick={() => {
          onPageChange(currentPage - 1);
        }}
      />

      <StyledNumber $size={size}>
        {currentPage} / {totalPages}
      </StyledNumber>
      <PaginationArrowButton
        size={size}
        direction="next"
        variant={arrowVariant}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </StyledNumberPagination>
  );
  if (totalCount === 0) return null;
  switch (type) {
    case "number":
      return (
        <StyledPagination>
          {renderNumber()}
          {hasSearchInput && renderSearchInput()}
        </StyledPagination>
      );
    case "basic":
      return (
        <StyledPagination>
          {renderDefault()}
          {hasSearchInput && renderSearchInput()}
        </StyledPagination>
      );
  }
}
const StyledSearchInput = styled.div`
  ${normalBoxStyles};
  column-gap: 0.8rem;
  > input {
    width: 6rem;
    height: 3rem;
    padding: 0.5rem 0.8rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.neutrals400};
    border-radius: 0.6rem;
    text-align: center;
    font-size: 1.4rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.neutrals800};
    letter-spacing: -0.02rem;

    &[type="number"]::-webkit-inner-spin-button,
    &[type="number"]::-webkit-outer-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    &[type="number"] {
      -moz-appearance: textfield;
    }
  }
  > p {
    font-size: 1.4rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.neutrals500};
    letter-spacing: -0.02rem;
  }
`;
const StyledNumber = styled.span<{ $size: "small" | "default" }>`
  font-size: ${({ $size }) => ($size === "small" ? "1.4rem" : "1.6rem")};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.neutrals800};
  letter-spacing: -0.02rem;
`;

const StyledNumberPagination = styled.div`
  ${normalBoxStyles};
  flex-direction: row;
  width: fit-content;
  column-gap: 1.6rem;
`;

const StyledPageButton = styled.button<{
  $isActive: boolean;
  $size: "small" | "default";
}>`
  ${centerBoxStyles};
  background-color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary500 : theme.colors.white};
  border-radius: 0.6rem;
  min-width: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};
  padding: 0 0.15rem;
  height: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};

  > span {
    font-size: ${({ $size }) => ($size === "small" ? "1.2rem" : "1.6rem")};
    font-weight: 500;
    color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.white : theme.colors.neutrals800};
    letter-spacing: -0.02rem;
  }
  &:hover {
    background-color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary700 : theme.colors.primaryOp01};
  }
  &:active {
    background-color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary600 : theme.colors.primaryOp02};
  }
  &:disabled {
    background-color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary100 : theme.colors.white};
    color: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.white : theme.colors.neutrals300};
  }
  /* transition: background-color 0.2s ease-in-out; */
`;

const StyledDot = styled.div<{ $size: "small" | "default" }>`
  width: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};
  height: ${({ $size }) => ($size === "small" ? "3rem" : "3.4rem")};
  ${centerBoxStyles};
  font-size: ${({ $size }) => ($size === "small" ? "1.2rem" : "1.6rem")};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.neutrals800};
  line-height: 140%;
  letter-spacing: -0.02rem;
`;

const StyledBasicPagination = styled.div`
  ${normalBoxStyles};
  width: fit-content;
  column-gap: 1.6rem;
`;

const StyledPageButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

export const StyledPagination = styled.div`
  ${spaceBetweenBoxStyles};
  width: 100%;

  // 드래그 안되도록
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
`;
