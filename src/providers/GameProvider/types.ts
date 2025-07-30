import { ReactNode } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IUserGame } from "@/types/model/IUserGame.model";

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
  gameMembersSize: number;
  setGameMembersSize: (gameMembersSize: number) => void;
  timeLeft: number;
  setTimeLeft: (time: number) => void;
}
