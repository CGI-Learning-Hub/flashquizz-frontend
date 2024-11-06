"use client";

import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Header } from "@/components/Header";
import { headerImages } from "./utils";
import { MainWrapper } from "./style";
import { MainView } from "@/containers/MainView";

export const HomePage: FC = () => {
  return (
    <div>
      <Header items={headerImages} />
      <MainWrapper>
        <MainView />
      </MainWrapper>
    </div>
  );
};
