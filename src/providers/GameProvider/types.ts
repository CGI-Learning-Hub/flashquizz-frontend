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
  currentQuestion: IQuestion | null;
  setCurrentQuestion: (currentQuestion: IQuestion) => void;
}
