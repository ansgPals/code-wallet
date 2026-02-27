# 소개

토스트 팝업
App.tsx, store 설정 필수
useToast 훅을 통해 사용 권장장

## useToast 와 사용 (자세한 내용은 useToast.md 확인 바랍니다.)

```js
// App.tsx
import { ToastContainer } from "@/components/commons/Toast";

<ToastContainer />;

// 사용단
const toast = useToast();

<button onClick={() => toast.error("에러메세지")}> ERROR 10초</button>;
```
