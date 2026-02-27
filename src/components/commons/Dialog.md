# 소개

"확인"버튼만 있는 Alert 과 "확인/취소"버튼이 있는 Confirm 을 제공중입니다.
App.tsx, store 설정 필수
사용시 useAlert/useConfirm 훅을 통해 사용권장

## useAlert 으로 사용시 (자세한 내용은 useAlert.md 확인 바랍니다.)

```js
  const alert = useAlert();


        <button
          onClick={() => alert.error("Alert Title", "메세지메세지입니다.")}
        >
          ERROR
        </button>
        <button
          onClick={() => alert.secondary("Alert Title", "경고메세지입니다.")}
        >
          SECONDARY
        </button>
        <button
          onClick={() => alert.primary("Alert Title", "성공메세지입니다.")}
        >
          PRIMARY
        </button>

```

## useConfirm 으로 사용시 (자세한 내용은 useConfirm.md 확인 바랍니다.)

```js
  const confirm = useConfirm();

    <button
          onClick={async () => {
            const result = await confirm.error(
              "Confirm Title",
              "메세지메세지입니다."
            );
            console.log(result);
          }}
        >

```
