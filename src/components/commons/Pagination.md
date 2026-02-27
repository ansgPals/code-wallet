아래와 같이 사용 바랍니다.

```jsx
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 22 page
  const totalCount = 211;


<Pagination
  pageSize={10} //   pageSize?: number; default: 10
  currentPage={currentPage} // number
  totalCount={totalCount} // number
  onPageChange={handlePageChange} // ()=>void
  hasSearchInput={true} // boolean , 우측에 페이지탐색기능 노출여부부
  type="number" // type?: "number" | "basic" ;     default: "basic"
  size="small" //  size?: "small" | "default";  default : "default"
  arrowVariant="text" //
  //  arrowVariant?: "icon" | "text"; "이전" "다음" 버튼 의 아이콘 또는 텍스트 여부
/>
```
