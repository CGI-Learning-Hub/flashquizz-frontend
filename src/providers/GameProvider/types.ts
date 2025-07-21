import { ReactNode } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { IGame } from "@/types/model/Game.model";
import { IUserGame } from "@/types/model/IUserGame.model";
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
  currentStep: IQuizGameState;
  setCurrentStep: (currentStep: IQuizGameState) => void;
  game: IGame | null;
  setGame: (game: IGame | null) => void;
  myUser: IUserGame | null;
  setMyUser: (myUser: IUserGame | null) => void;
  gameMembers: IUserGame[];
  setGameMembers: (gameMembers: IUserGame[]) => void;
}
