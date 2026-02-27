import { useEffect } from "react";

import { Global, ThemeProvider } from "@emotion/react";
import { Route, Routes } from "react-router-dom";

import { ToastContainer } from "@/components/commons/Toast";
import Layout from "@/components/layouts/Layout";
import { useTheme } from "@/hooks/useTheme";
import NotFoundPage from "@/pages/404";
import ErrorPage from "@/pages/Error";

import { useAuthStore } from "@/store/authStore";
import { globalStyle } from "@/styles/globalStyle";
import { Alert, Confirm } from "@/components/commons/Dialog";
import { useAlertStore } from "@/store/alertStore";
import { useConfirmStore } from "@/store/confirmStore";
import { menuList } from "@/constants";

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const theme = useTheme();
  const { alert, closeAlert } = useAlertStore();
  const { confirm, closeConfirm } = useConfirmStore();

  useEffect(() => {
    useAuthStore.persist.rehydrate();
    checkAuth();
  }, [checkAuth]);
  console.log(menuList.flatMap((item) => item.menu));
  return (
    <ThemeProvider theme={theme}>
      <Global styles={globalStyle(theme)} />
      <Layout>
        <Routes>
          {/* 404, 500 페이지 */}
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="/error" element={<ErrorPage />} />

          {/* example category */}
          {menuList.flatMap((menuItem) => {
            return menuItem.menu.map((menuItem) => {
              if (menuItem.subMenu) {
                return menuItem.subMenu.map((subMenuItem) => (
                  <Route
                    key={subMenuItem.route}
                    path={subMenuItem.route}
                    element={
                      subMenuItem.component ? (
                        <subMenuItem.component />
                      ) : (
                        <div>Empty</div>
                      )
                    }
                  />
                ));
              }
              return (
                <Route
                  key={menuItem.route}
                  path={menuItem.route}
                  element={
                    menuItem.component ? (
                      <menuItem.component />
                    ) : (
                      <div>Empty</div>
                    )
                  }
                />
              );
            });
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
      <ToastContainer />
      {alert?.message && <Alert alert={alert} onClose={closeAlert} />}
      {confirm?.message && (
        <Confirm
          confirm={confirm}
          onConfirm={() => {
            confirm.resolve(true);
            closeConfirm();
          }}
          onCancel={() => {
            confirm.resolve(false);
            closeConfirm();
          }}
        />
      )}
    </ThemeProvider>
  );
}

export default App;
