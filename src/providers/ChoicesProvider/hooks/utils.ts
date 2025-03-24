import { TFunction } from "i18next";

import { Question } from "@/types/model/Question.model";

export const resetMediaAndText = () => ({
  questionText: "",
  mediaFile: null,
  mediaType: null,
});

export const createChoices = (question: Question, isCorrect: boolean, title: string) => [
  {
    id: Date.now(),
    title: title,
    questionId: question.id,
    isCorrect,
  },
];

export const createBooleanChoices = (question: Question, t: TFunction) => [
  {
    id: Date.now(),
    title: t("flashquizz.slide.choice.true"),
    questionId: question.id,
    isCorrect: true,
  },
  {
    id: Date.now() + 1,
    title: t("flashquizz.slide.choice.false"),
    questionId: question.id,
    isCorrect: false,
  },
];
