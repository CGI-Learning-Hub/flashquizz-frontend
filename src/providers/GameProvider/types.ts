import { ReactNode } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { IChoice } from "@/types/model/IChoice.model";
import { IChoiceCount } from "@/types/model/IChoiceCount";
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IRank } from "@/types/model/IRank.model";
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
  timeLeft: number | null;
  setTimeLeft: (time: number | null) => void;
  validatedAnswers: number[];
  setValidatedAnswers: (choices: number[]) => void;
  choicesResults: IChoice[] | null;
  setChoicesResults: (choices: IChoice[] | null) => void;
  allAnswersSize: number;
  setAllAnswersSize: (size: number) => void;
  allPlayersSize: number;
  allResults: IChoiceCount[] | null;
  setAllResults: (choicesCount: IChoiceCount[] | null) => void;
  setAllPlayersSize: (size: number) => void;
  maxQuestionSize: number;
  setMaxQuestionSize: (size: number) => void;
  rankingList: IRank[] | null;
  setRankingList: (list: IRank[] | null) => void;
  countableQuestionIndex?: number;
}
