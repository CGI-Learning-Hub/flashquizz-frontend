"use client";

import { ThemeProvider } from "@cgi-learning-hub/theme";
import { Loader } from "@cgi-learning-hub/ui";
import { CssBaseline } from "@mui/material";
import "dayjs/locale/fr";
import { signIn } from "next-auth/react";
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

import { ClientLayoutWrapper, LoaderWrapper } from "./style";
import { ClientLayoutProps } from "./types";

export const ClientLayout: FC<ClientLayoutProps> = ({ session, children }) => {
  const [isTokenSet, setIsTokenSet] = useState(false);
  const environment = useEnvironment();

  useEffect(() => {
    if (session?.error === "RefreshAccessTokenError") {
      return void signIn(getHostResolver(window.location.hostname), {
        redirect: false,
        callbackUrl: window.location.origin,
      });
    }
    if (session?.token) {
      store.dispatch(setToken(session.token));
      return setIsTokenSet(true);
    }
  }, [session]);

  if (!isTokenSet) {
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
        {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any */}
        <ThemeProvider themeId={(environment.theme as any) ?? "default"}>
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
