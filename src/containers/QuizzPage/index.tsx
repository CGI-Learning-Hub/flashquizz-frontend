"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/Header";
import { CurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlidesProvider } from "@/providers/SlidesProvider";

import { QuizzView } from "../QuizzView";
import { quizzPageStyle } from "./style";
import { QuizzPageProps } from "./types";

export const QuizzPage: FC<QuizzPageProps> = () => {
  return (
    <Box sx={quizzPageStyle}>
      <Header />
      <SlidesProvider>
        <CurrentSlideProvider>
          <QuizzView />
        </CurrentSlideProvider>
      </SlidesProvider>
    </Box>
  );
};
