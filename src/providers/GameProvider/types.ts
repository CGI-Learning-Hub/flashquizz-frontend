import { ReactNode } from "react";

import { IQuestion } from "@/types/model/Question.model";

export interface IGameProviderProps {
  children: ReactNode;
}

export interface IGameProviderContext {
  isAuthor: boolean;
  setIsAuthor: (isAuthor: boolean) => void;
  isStarted: boolean;
  setIsStarted: (isStarted: boolean) => void;
  questions: IQuestion[];
  setQuestions: (questions: IQuestion[]) => void;
  quizzId: string;
  setQuizzId: (quizzId: string) => void;
  currentQuestion: IQuestion;
  setCurrentQuestion: (currentQuestion: IQuestion) => void;
}
