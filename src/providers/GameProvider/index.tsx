"use client";

import { FC, createContext, useContext, useMemo, useState } from "react";

import { GameProviderContextType, GameProviderProps } from "./types";

const GameProviderContext = createContext<GameProviderContextType | null>(null);

export const useGameProvider = () => {
  const context = useContext(GameProviderContext);
  if (!context) {
    throw new Error("useGameProvider must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: FC<GameProviderProps> = ({ children }) => {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [isAuthor, setIsAuthor] = useState<boolean>(false);

  const value = useMemo<GameProviderContextType>(
    () => ({
      isStarted,
      setIsStarted,
      isAuthor,
      setIsAuthor,
    }),
    [isStarted, isAuthor],
  );

  return <GameProviderContext.Provider value={value}>{children}</GameProviderContext.Provider>;
};
