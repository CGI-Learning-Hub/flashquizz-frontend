import { ReactNode, RefObject } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export interface SlidesProviderProps {
  children: ReactNode;
}

export type SlidesProviderContextType = {
  questions: Question[];
  quizzId: string;
  handleCreateQuestion: () => void;
  addSlideButtonRef: RefObject<HTMLButtonElement>;
  currentQuestionType: QUESTION_TYPE;
  setCurrentQuestionType: (type: QUESTION_TYPE) => void;
  newChoiceTitle: string;
  setNewChoiceTitle: (title: string) => void;
  handleAddChoice: () => Question["choices"][number] | undefined;
  handleAddUniqueChoice: () => void;
  handleChoiceTitleChange: (id: number, title: string) => void;
  handleDeleteChoice: (id: number) => void;
  setUniqueCorrectAnswer: (id: number) => void;
  currentQuestion: Question | null;
  currentQuestionFile: File | null;
  setCurrentQuestionFile: (file: File | null) => void;
  setUpdatedCurrentQuestion: (question: Question) => void;
};
