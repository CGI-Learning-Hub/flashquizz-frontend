import { Question } from "@/types/model/Question.model";

export interface TimeOption {
  value: number;
  i18nKey: string;
}

export type EditSlideQuestionProps = {
  question: Question;
};
