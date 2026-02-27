## 사용예시

confirm 은 유저의 클릭에 따라 true/false 를 반환합니다.
사용시 asyc/await 와 사용해주세요.

```js
const confirm = useConfirm();

// confirm.[type](타이틀,메세지,{취소텍스트,확인텍스트트})
const test = () => {
  async () => {
    const result = await confirm.error("Confirm Title", "메세지메세지입니다.");
    console.log(result);
  };
};

const test2 = () => {
  confirm.secondary("경고메세지", "경고메세지입니다.", {
    cancleButtonText: "무시",
    confirmButtonText: "확인",
  });
};
```

- 상세
  type : "error" | "primary" | "secondary"
  // 빨강 초록 회색

title, message,{candleButtonText,confirmCuttonText}
순으로 입력해 사용
