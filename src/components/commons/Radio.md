## 사용예시

```jsx
  const [radioValue, setRadioValue] = useState("");
  const handleRadioChange = (value: string) => {
    setRadioValue(value);
  };


<Radio
  size="large"
  label="라디오 그룹"
  options={[
    { label: "Radio1", value: "radio1" },
    { label: "Radio2", value: "radio2" },
    { label: "Radio3", value: "radio3" },
  ]}
  value={radioValue}
  onChange={handleRadioChange}
  type="row"
  isRequired={true}
/>
```

## Props

size : "large"|"medium"|"samll"
options : 라디오버튼들의 label, value 로 이루어진 배열
value : checked 로 표시할 값
onChange : 아이템 클릭시 실행할 함수
type: "row"|"column" (defulat: column)
label : 상단에 노출할 그룹 라벨 (optional)
isRequired : 필수여부 (optional)
