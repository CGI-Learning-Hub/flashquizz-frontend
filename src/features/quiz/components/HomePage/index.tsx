"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/features/quiz/components/Header";

import { MainView } from "./MainView";
import { HomepageStyle, MainWrapper } from "./style";

export const HomePage: FC = () => {
  return (
    <Box sx={HomepageStyle}>
      <Header />
      <MainWrapper>
        <MainView />
      </MainWrapper>
    </Box>
  );
};
