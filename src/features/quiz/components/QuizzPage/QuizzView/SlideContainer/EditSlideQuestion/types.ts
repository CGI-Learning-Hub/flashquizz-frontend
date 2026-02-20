import { IQuestion } from "@/shared/types/model/IQuestion.model";

export interface ITimeOption {
  value: number;
  i18nKey: string;
}

export interface IEditSlideQuestionProps {
  question: IQuestion;
}
