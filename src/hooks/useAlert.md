## 사용예시

```js
const alert = useAlert();

// alert.[type](타이틀,메세지)

const test = () => {
  alert.error("Alert Title", "메세지메세지입니다.");
};
const test2 = () => {
  alert.secondary("Alert Title", "메세지메세지입니다.");
};
const test3 = () => {
  alert.primary("Alert Title", "메세지메세지입니다.");
};
```

- 상세
  type : "error" | "primary" | "secondary"
  // 빨강 초록 회색
