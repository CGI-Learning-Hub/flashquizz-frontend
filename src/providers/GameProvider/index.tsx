"use client";

import { FC, createContext, useContext, useMemo, useState } from "react";

import { IQuestion } from "@/types/model/Question.model";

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
  const [isStarted, setIsStarted] = useState<boolean>(true); // ws
  const [isAuthor, setIsAuthor] = useState<boolean>(false); // ws
  const [currentQuestion, setCurrentQuestion] = useState<IQuestion | null>(null); // ws

  const value = useMemo<IGameProviderContext>(
    () => ({
      isStarted,
      setIsStarted,
      isAuthor,
      setIsAuthor,
      currentQuestion,
      setCurrentQuestion,
    }),
    [isStarted, isAuthor, currentQuestion],
  );

  return <GameProviderContext.Provider value={value}>{children}</GameProviderContext.Provider>;
};
