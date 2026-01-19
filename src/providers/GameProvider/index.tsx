"use client";

import { useSession } from "next-auth/react";
import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { IChoice } from "@/types/model/IChoice.model";
import { IChoiceCount } from "@/types/model/IChoiceCount";
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IRank } from "@/types/model/IRank.model";
import { IUserGame } from "@/types/model/IUserGame.model";

import { IGameProviderContext, IGameProviderProps } from "./types";

const GameProviderContext = createContext<IGameProviderContext | null>(null);

export const useGameProvider = () => {
  const context = useContext(GameProviderContext);
  if (!context) {
    throw new Error("useGameProvider must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: FC<IGameProviderProps> = ({ children }) => {
  const { data: session } = useSession();

  const [game, setGame] = useState<IGame | null>(null);
  const [myUser, setMyUser] = useState<IUserGame | null>(null);
  const [gameMembersSize, setGameMembersSize] = useState<number>(0);
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [isAuthor, setIsAuthor] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<IQuestion | null>(null);
  const [currentStep, setCurrentStep] = useState<IQuizGameState>(
    session ? IQuizGameState.WAITING : IQuizGameState.PLAYER_ACCESS,
  );
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [validatedAnswers, setValidatedAnswers] = useState<number[]>([]);
  const [choicesResults, setChoicesResults] = useState<IChoice[] | null>(null);
  const [allAnswersSize, setAllAnswersSize] = useState<number>(0);
  const [allPlayersSize, setAllPlayersSize] = useState<number>(0);
  const [maxQuestionSize, setMaxQuestionSize] = useState<number>(0);
  const [allResults, setAllResults] = useState<IChoiceCount[] | null>(null);
  const [rankingList, setRankingList] = useState<IRank[] | null>(null);
  const [countableQuestionIds, setCountableQuestionIds] = useState<Set<number>>(new Set());
  const countableQuestionIndex = countableQuestionIds.size - 1;

  useEffect(() => {
    if (currentQuestion?.scoreable && !countableQuestionIds.has(currentQuestion.id)) {
      setCountableQuestionIds(prev => new Set(prev).add(currentQuestion.id));
    }
  }, [currentQuestion]);

  const value = useMemo<IGameProviderContext>(
    () => ({
      isStarted,
      setIsStarted,
      isAuthor,
      setIsAuthor,
      currentQuestion,
      setCurrentQuestion,
      currentStep,
      setCurrentStep,
      game,
      setGame,
      myUser,
      setMyUser,
      gameMembersSize,
      setGameMembersSize,
      timeLeft,
      setTimeLeft,
      validatedAnswers,
      setValidatedAnswers,
      choicesResults,
      setChoicesResults,
      allAnswersSize,
      setAllAnswersSize,
      allPlayersSize,
      setAllPlayersSize,
      allResults,
      setAllResults,
      maxQuestionSize,
      setMaxQuestionSize,
      rankingList,
      setRankingList,
      countableQuestionIndex,
    }),
    [
      isStarted,
      isAuthor,
      currentQuestion,
      currentStep,
      game,
      myUser,
      gameMembersSize,
      timeLeft,
      validatedAnswers,
      choicesResults,
      allAnswersSize,
      allPlayersSize,
      allResults,
      maxQuestionSize,
      rankingList,
      countableQuestionIndex,
    ],
  );

  return <GameProviderContext.Provider value={value}>{children}</GameProviderContext.Provider>;
};
