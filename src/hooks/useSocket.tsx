import { useEffect, useRef, useState } from "react";

// ==========================
// useWebSocket 훅
// 추후 WebSocket 통신 규격 확정 필요
//
// 1. 하나의 URL로 메시지와 알람을 동시에 처리할 경우
//    - 서버에서 type 구분하여 전송 (예: { type: "message"/"alarm", payload: {...} })
//    - 현재 messages 상태 구조를 수정 필요
//      -> 상위 객체(payload)로 분리하여 타입별 메시지 관리
//    - 전역 훅 하나에서 여러 타입 구독 처리 가능
//
// 2. URL을 각각 분리할 경우 (예) 메시지용, 알람용 등등등)
//    - 현재 방식 그대로 사용 가능
//    - 페이지별/전체 페이지 훅에서 각각 연결
// ==========================

interface Message {
  type: "sent" | "received";
  text: string;
}

export function useWebSocket(url: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // WebSocket 연결 등록
    socketRef.current = new WebSocket(url);

    // 연결 성공 시
    socketRef.current.onopen = () => {
      console.log("WebSocket 연결 성공");
    };

    // 서버에서 메시지 수신 시
    socketRef.current.onmessage = (event) => {
      console.log("받은 메시지:", event.data);
      // messages 상태에 추가
      setMessages((prev) => [...prev, { type: "received", text: event.data }]);
    };

    // 에러 발생 시
    socketRef.current.onerror = (error) => {
      console.error("WebSocket 에러:", error);
    };

    // 연결 종료 시
    socketRef.current.onclose = () => {
      console.log("WebSocket 연결 종료");
    };

    // 컴포넌트 언마운트 시 연결 종료
    return () => {
      socketRef.current?.close();
    };
  }, [url]); // url이 바뀌면 다시 연결

  // 서버로 메시지 전송
  const sendMessage = (msg: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(msg);
      setMessages((prev) => [...prev, { type: "sent", text: msg }]);
    } else {
      console.warn("WebSocket이 열려 있지 않습니다.");
    }
  };

  // 반환값
  return { messages, sendMessage };
}
