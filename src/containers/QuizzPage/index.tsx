"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/headers/Header";
import { CurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlidesProvider } from "@/providers/SlidesProvider";

import { QuizzView } from "../QuizzView";
import { quizzPageStyle } from "./style";

export const QuizzPage: FC = () => {
  return (
    <SlidesProvider>
      <CurrentSlideProvider>
        <Box sx={quizzPageStyle}>
          <Header />
          <QuizzView />
        </Box>
      </CurrentSlideProvider>
    </SlidesProvider>
  );
};
