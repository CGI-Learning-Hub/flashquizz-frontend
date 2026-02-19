"use client";

import { ThemeProvider } from "@cgi-learning-hub/theme";
import { Loader } from "@cgi-learning-hub/ui";
import { CssBaseline } from "@mui/material";
import "dayjs/locale/fr";
import { signIn } from "next-auth/react";
import { usePathname } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { getHostResolver } from "@/auth.mapper";
import "@/core/style/globals.css";
import { getI18nProvider } from "@/i18n";
import "@/i18n/client";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { ModalProvider } from "@/providers/ModalProvider";
import { QuizzProvider } from "@/providers/QuizzProvider";
import { QuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { TabsProvider } from "@/providers/TabsProvider";
import { setToken, store } from "@/stores/store";
import { isPrivateRoute } from "@/utils/isPrivateRoute";
import { setLogoutCallback } from "@/utils/logoutState";

import { ClientLayoutWrapper, LoaderWrapper } from "./style";
import { IClientLayoutProps } from "./types";

export const ClientLayout: FC<IClientLayoutProps> = ({ session, children }) => {
  const [isTokenSet, setIsTokenSet] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const environment = useEnvironment();
  const pathname = usePathname();
  useEffect(() => {
    setLogoutCallback(() => {
      setIsLoggingOut(true);
    });
  }, []);

  useEffect(() => {
    if (isPrivateRoute(pathname)) {
      if (!session || session.error === "RefreshAccessTokenError") {
        void signIn(getHostResolver(window.location.hostname), {
          callbackUrl: window.location.href,
        });
        return;
      }

      if (session.token) {
        store.dispatch(setToken(session.token));
        setIsTokenSet(true);
      }
    } else {
      setIsTokenSet(true);
    }
  }, [session, pathname]);

  if (!isTokenSet || isLoggingOut) {
    return (
      <ClientLayoutWrapper>
        <LoaderWrapper>
          <Loader />
        </LoaderWrapper>
      </ClientLayoutWrapper>
    );
  }

  return (
    <I18nextProvider i18n={getI18nProvider()} defaultNS="flashquizz">
      <Provider store={store}>
        <ThemeProvider
          themeId={environment.theme}
          options={{
            palette: {
              brand: {
                main: "#5236AB",
              },
            },
            breakpoints: {
              values: {
                xs: 0,
                sm: 600,
                md: 900,
                lg: 1200,
                xl: 1536,
                mobile: 0,
                tablet: 640,
                laptop: 1024,
                desktop: 1200,
              },
            },
          }}>
          <TabsProvider>
            <QuizzProvider>
              <QuizzSelectedProvider>
                <ModalProvider>
                  <CssBaseline />
                  <ClientLayoutWrapper>
                    {children}
                    <ToastContainer
                      position="top-right"
                      autoClose={3000}
                      hideProgressBar={false}
                      newestOnTop={false}
                      closeOnClick
                      rtl={false}
                      pauseOnFocusLoss
                      draggable
                      pauseOnHover
                      theme="light"
                    />
                  </ClientLayoutWrapper>
                </ModalProvider>
              </QuizzSelectedProvider>
            </QuizzProvider>
          </TabsProvider>
        </ThemeProvider>
      </Provider>
    </I18nextProvider>
  );
};
