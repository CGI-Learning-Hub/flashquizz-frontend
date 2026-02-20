import { ReactNode, RefObject } from "react";

import { IQuestion } from "@/shared/types/model/IQuestion.model";

export interface ISlidesProviderProps {
  children: ReactNode;
}

export interface ISlidesProviderContextType {
  questions: IQuestion[];
  setQuestions: (questions: IQuestion[]) => void;
  quizzId: string;
  handleCreateQuestion: () => Promise<void>;
  addSlideButtonRef: RefObject<HTMLButtonElement>;
  lastCreatedOrderNumRef: RefObject<number | null>;
  markQuestionForSelection: (orderNum: number | null) => void;
}
