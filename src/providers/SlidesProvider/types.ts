import { ReactNode, RefObject } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Choice } from "@/types/model/Choice.model";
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
  choices: Choice[];
  setChoices: (choices: Choice[]) => void;
  newChoiceTitle: string;
  setNewChoiceTitle: (title: string) => void;
  handleAddChoice: () => void;
  handleChoiceTitleChange: (id: number, title: string) => void;
  handleChoiceDelete: (id: number) => void;
  setUniqueCorrectAnswer: (id: number) => void;
};
