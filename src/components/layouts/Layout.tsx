import styled from "@emotion/styled";
import { useLocation } from "react-router-dom";
import { useToggle } from "@/hooks";

import Header from "@/components/layouts/Header";
import Menu from "@/components/layouts/Menu";
import { menuList } from "@/constants";
import { type Children } from "@/types";
import { useEffect } from "react";
import { usePageWidth } from "@/hooks/usePageWidth";

export default function Layout(props: Children) {
  const { children } = props;
  const hiddenMenuPaths = ["/login", "/logout", "/404", "/error", "/signup"];
  const location = useLocation();
  const currentPath = location.pathname || "/";
  const [menuHidden, handleMenuHidden] = useToggle(false);
  const isHiddenMenu = hiddenMenuPaths.includes(currentPath) || menuHidden;

  const pageWidth = usePageWidth();
  const isMobile = (pageWidth ?? 1200) < 1200;

  useEffect(() => {
    if (isMobile && !menuHidden) {
      handleMenuHidden();
    } else if (!isMobile && menuHidden) {
      handleMenuHidden();
    }
  }, [isMobile]);

  return (
    <StyledMainLayoutWrapper hasManuWidth={!isHiddenMenu && !isMobile}>
      <Header onToggle={handleMenuHidden} />
      <div>
        {!isHiddenMenu && <Menu menuList={menuList} />}
        <main>{children}</main>
      </div>
    </StyledMainLayoutWrapper>
  );
}
const StyledMainLayoutWrapper = styled.div<{ hasManuWidth: boolean }>`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  min-height: 0;

  z-index: 100;
  background-color: ${(props) => props.theme.colors.neutrals100};

  > div {
    display: flex;
    flex: 1;
    min-height: 60rem;
    padding-top: 5rem;
    padding-left: ${({ hasManuWidth }) => (hasManuWidth ? "20rem" : "0")};

    > main {
      background-color: ${(props) => props.theme.colors.neutrals100};
      flex: 1;
      min-height: 0;
      min-width: 100rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 1.8rem 1rem 1.5rem 2rem;
    }
  }
`;
