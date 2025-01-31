"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/Header";
import { MainView } from "@/containers/MainView";

import { HomepageStyle, MainWrapper } from "./style";
import { HomePageProps } from "./types";

export const HomePage: FC<HomePageProps> = ({ logo, headerColor }) => {
  return (
    <Box sx={HomepageStyle}>
      <Header logo={logo} headerColor={headerColor} />
      <MainWrapper>
        <MainView />
      </MainWrapper>
    </Box>
  );
};
