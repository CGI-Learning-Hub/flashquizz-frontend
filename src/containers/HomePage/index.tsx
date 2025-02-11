"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/Header";
import { MainView } from "@/containers/MainView";

import { HomepageStyle, MainWrapper } from "./style";
import { HomePageProps } from "./types";

export const HomePage: FC<HomePageProps> = () => {
  return (
    <Box sx={HomepageStyle}>
      <Header />
      <MainWrapper>
        <MainView />
      </MainWrapper>
    </Box>
  );
};
