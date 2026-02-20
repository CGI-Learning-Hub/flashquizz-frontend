"use client";

import { Stack } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/features/quiz/components/Header";
import { CurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { SlidesProvider } from "@/features/quiz/providers/SlidesProvider";

import { QuizzView } from "./QuizzView";

export const QuizzPage: FC = () => {
  return (
    <SlidesProvider>
      <CurrentSlideProvider>
        <Stack alignItems="center" sx={{ height: "100vh" }}>
          <Header />
          <QuizzView />
        </Stack>
      </CurrentSlideProvider>
    </SlidesProvider>
  );
};
