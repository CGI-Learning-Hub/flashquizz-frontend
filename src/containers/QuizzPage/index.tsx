"use client";

import { Stack } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/headers/Header";
import { CurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlidesProvider } from "@/providers/SlidesProvider";

import { QuizzView } from "../QuizzView";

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
