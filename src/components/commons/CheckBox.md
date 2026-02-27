```js
const [isChecked, handleChecked] = useToggle(false);

<CheckBox
  size="medium"
  label="CheckBox"
  isMinusIcon={true}
  isChecked={isChecked}
  onChange={handleChecked}
/>;
```

size : 사이즈 "small" | "medium" | "large";
label : 체크박스 우측에 노출될 라벨
isMinusIcon : 체크모양아이콘이면 false(default), 마이너스모양 아이콘이면 true
isChecked : 체크여부
onChange : 체크박스 클릭 이벤트시 작동할 함수수
