import { ReactNode, RefObject } from "react";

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
  lastCreatedOrderNumRef: RefObject<number | null>;
  markQuestionForSelection: (orderNum: number | null) => void;
};
