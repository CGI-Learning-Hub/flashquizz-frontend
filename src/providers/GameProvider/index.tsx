"use client";

import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";

import { IQuestion } from "@/types/model/Question.model";

import { IGameProviderContext, IGameProviderProps } from "./types";
import { mockQuestion } from "./utils";

const GameProviderContext = createContext<IGameProviderContext | null>(null);

export const useGameProvider = () => {
  const context = useContext(GameProviderContext);
  if (!context) {
    throw new Error("useGameProvider must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: FC<IGameProviderProps> = ({ children }) => {
  const [isStarted, setIsStarted] = useState<boolean>(true);
  const [isAuthor, setIsAuthor] = useState<boolean>(false);
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [quizzId, setQuizzId] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState(questions.length ? questions[0] : mockQuestion);

  useEffect(() => {
    if (questions.length) {
      setCurrentQuestion(questions[0]);
    }
  }, [questions]);

  const value = useMemo<IGameProviderContext>(
    () => ({
      isStarted,
      setIsStarted,
      isAuthor,
      setIsAuthor,
      questions,
      setQuestions,
      quizzId,
      setQuizzId,
      currentQuestion,
      setCurrentQuestion,
    }),
    [isStarted, isAuthor, questions, quizzId, currentQuestion],
  );

  return <GameProviderContext.Provider value={value}>{children}</GameProviderContext.Provider>;
};
