"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { Header } from "@/components/Header";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { QuizzView } from "../QuizzView";
import { quizzPageStyle } from "./style";
import { QuizzPageProps } from "./types";

export const QuizzPage: FC<QuizzPageProps> = ({ quizzId }) => {
  const quizz: AllQuizzResponse = {
    id: quizzId,
    title: "Mon premier quizz",
    creationDate: new Date(),
    deleted: false,
    image: "",
    public: false,
    questions: 0,
  };
  return (
    <Box sx={quizzPageStyle}>
      <Header />
      <QuizzView quizz={quizz} />
    </Box>
  );
};
