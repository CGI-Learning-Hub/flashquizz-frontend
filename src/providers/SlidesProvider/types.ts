import { ReactNode, RefObject } from "react";

import { QuestionType } from "@/core/enum/questionType";
import { IQuestion } from "@/types/model/IQuestion.model";

export interface ISlidesProviderProps {
  children: ReactNode;
}

export interface ISlidesProviderContextType {
  questions: IQuestion[];
  setQuestions: (questions: IQuestion[]) => void;
  quizzId: string;
  handleCreateQuestion: (type?: QuestionType) => Promise<void>;
  addSlideButtonRef: RefObject<HTMLButtonElement>;
  lastCreatedOrderNumRef: RefObject<number | null>;
  markQuestionForSelection: (orderNum: number | null) => void;
}
