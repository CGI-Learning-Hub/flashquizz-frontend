import { QUESTION_TYPE } from "@/core/enum/questionType";

export interface SlideQuestionProps {
  questionType: QUESTION_TYPE;
}

export interface TimeOption {
  value: number;
  i18nKey: string;
}