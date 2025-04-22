"use client";

import { FC, createContext, useContext, useMemo, useState } from "react";

import { IAllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { IQuizzSelectedProviderContextType, IQuizzSelectedProviderProps } from "./types";

const QuizzSelectedProviderContext = createContext<IQuizzSelectedProviderContextType | null>(null);

export const useQuizzSelectedProvider = () => {
  const context = useContext(QuizzSelectedProviderContext);
  if (!context) {
    throw new Error("useQuizzSelectedProvider must be used within a QuizzSelectedProvider");
  }
  return context;
};

export const QuizzSelectedProvider: FC<IQuizzSelectedProviderProps> = ({ children }) => {
  const [selectedQuizzes, setQuizzSelected] = useState<IAllQuizzResponse[]>([]);

  const toggleQuizzSelection = (quizz: IAllQuizzResponse) => {
    setQuizzSelected(prevQuizzes =>
      prevQuizzes.find(q => q.id === quizz.id) ? prevQuizzes.filter(q => q.id !== quizz.id) : [...prevQuizzes, quizz],
    );
  };

  const isQuizzSelected = (quizz: IAllQuizzResponse) => {
    return selectedQuizzes.some(q => q.id === quizz.id);
  };

  const resetResources = () => {
    setQuizzSelected([]);
  };

  const value = useMemo<IQuizzSelectedProviderContextType>(
    () => ({
      selectedQuizzes,
      toggleQuizzSelection,
      isQuizzSelected,
      resetResources,
    }),
    [selectedQuizzes],
  );

  return <QuizzSelectedProviderContext.Provider value={value}>{children}</QuizzSelectedProviderContext.Provider>;
};
