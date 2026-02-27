import React, { useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { LOGIN_URL } from "@/constants";
import { useAuthStore } from "@/store/authStore";
import type { WithAuthHocProps } from "@/types";

export function withAuth<P extends WithAuthHocProps>(
  WrappedComponent: React.ComponentType<P>
) {
  const WithAuthComponent = (props: P) => {
    const navigate = useNavigate();
    const { isLoggedIn, isLoading } = useAuthStore();

    useEffect(() => {
      // 로딩이 완료되고 로그인되지 않은 경우 로그인 페이지로 리다이렉트
      if (!isLoading && !isLoggedIn) {
        navigate(LOGIN_URL, { replace: true });
      }
    }, [isLoggedIn, isLoading, navigate]);

    // 로딩 중이거나 로그인되지 않은 경우 로딩 표시
    if (isLoading || !isLoggedIn) {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            fontSize: "1.6rem",
          }}
        >
          로딩 중...
        </div>
      );
    }

    // 로그인된 경우 원본 컴포넌트 렌더링
    return <WrappedComponent {...props} />;
  };

  WithAuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;

  return WithAuthComponent;
}

export default withAuth;
