import { IQuestion } from "@/types/model/Question.model";

export interface ITimeOption {
  value: number;
  i18nKey: string;
}

export interface IEditSlideQuestionProps {
  question: IQuestion;
}
