```js
  // 탭 목록: 각 탭의 표시 텍스트(label)과 식별용 값(value)
  const tabInfo = [
    { label: "Tab 1", value: "tab1" },
    { label: "Tab 2", value: "tab2", disabled: true }, // disabled 의 경우
    { label: "Tab 3", value: "tab3" },
  ];

  // 각 탭(value)에 대응하는 콘텐츠
  const tabContent = {
    tab1: <div>Content for Tab 1</div>,
    tab2: <div>Content for Tab 2</div>,
    tab3: <div>Content for Tab 3</div>,
  };

  // tabInfo의 value를 기반으로 유니온 타입("tab1" | "tab2" | "tab3")을 자동 생성
  type activeTabType = typeof tabInfo[number]["value"];

  // 현재 선택된 탭 상태
  const [activeTab, setActiveTab] = useState<activeTabType>("tab1");

  <Tabs 
    item={tabInfo}
    type="bg"
    onClick={(value: string) => setActiveTab(value as activeTabType)}
    activeTab={activeTab}
  />

  <StyledTabContent>
    {tabContent[activeTab as keyof typeof tabContent]} 
    {/* 
      타입스크립트는 activeTab을 string으로 인식하므로
      keyof typeof tabContent로 단언하여 안전하게 접근 
    */}
  </StyledTabContent>
```

```
### Props 설명
item
탭에 전달되는 label, value로 구성된 객체 배열
(예: { label: "Tab 1", value: "tab1" })

type
탭 스타일을 결정하는 속성
사용할 수 있는 값: "bg", "n-bg", "line", "c-left", "c-bottom"

size (optional)
"sm" 또는 "md" 값을 전달해 크기를 조정할 수 있음

activeTab
현재 활성화된 탭의 value

onClick
탭 클릭 시 실행되는 함수
(value: string) => void 형태로 클릭된 탭의 value를 반환
```

```
### type별 스타일 설명

bg → 가로(row)형, 배경 있음, active 시 배경 #fff
n-bg → 가로(row)형, 배경 없음, active 시 배경 #fff
line → 가로(row)형, 상하 라인, active 시 하단 라인 표시
c-left → 세로(column)형, active 시 왼쪽 라인 표시
c-bottom → 세로(column)형, active 시 하단 라인 표시

### 상태
- Default
- Hover & active
- disabled
```