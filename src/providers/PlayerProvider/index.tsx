"use client";

import { FC, createContext, useContext, useMemo, useState } from "react";

import { PlayerProviderContextType, PlayerProviderProps } from "./types";

const PlayerProviderContext = createContext<PlayerProviderContextType | null>(null);

export const usePlayerProvider = () => {
  const context = useContext(PlayerProviderContext);
  if (!context) {
    throw new Error("usePlayerProvider must be used within a PlayerProvider");
  }
  return context;
};

export const PlayerProvider: FC<PlayerProviderProps> = ({ children }) => {
  const [hasAccess, setHasAccess] = useState<boolean>(false);
  const [hasAccessQuiz, setHasAccessQuiz] = useState<boolean>(false);

  const value = useMemo<PlayerProviderContextType>(
    () => ({ hasAccess, setHasAccess, hasAccessQuiz, setHasAccessQuiz }),
    [hasAccess, hasAccessQuiz],
  );

  return <PlayerProviderContext.Provider value={value}> {children} </PlayerProviderContext.Provider>;
};
