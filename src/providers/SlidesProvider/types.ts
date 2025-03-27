import { ReactNode, RefObject } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export interface SlidesProviderProps {
  children: ReactNode;
}

export type SlidesProviderContextType = {
  questions: Question[];
  setQuestions: (questions: Question[]) => void;
  quizzId: string;
  handleCreateQuestion: () => void;
  addSlideButtonRef: RefObject<HTMLButtonElement>;
  currentQuestionType: QUESTION_TYPE;
  setCurrentQuestionType: (type: QUESTION_TYPE) => void;
  lastCreatedOrderNumRef: RefObject<number | null>;
  markQuestionForSelection: (orderNum: number | null) => void;
};
