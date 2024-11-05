"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import "dayjs/locale/fr";
import { FC } from "react";
import { I18nextProvider } from "react-i18next";
import { Provider } from "react-redux";
import "react-toastify/dist/ReactToastify.css";

import theme from "@/core/style/theme";
import { getI18nProvider } from "@/i18n";
import "@/i18n/client";
import { store } from "@/stores/store";

import "../../core/style/globals.css";
import { ClientLayoutWrapper } from "./style";
import { ClientLayoutProps } from "./types";

export const ClientLayout: FC<ClientLayoutProps> = ({ children }) => {
  return (
    <I18nextProvider i18n={getI18nProvider()} defaultNS="flashquizz">
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        </ThemeProvider>
      </Provider>
    </I18nextProvider>
  );
};
