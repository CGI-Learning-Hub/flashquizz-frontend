"use client";

import { usePathname } from "next/navigation";
import { FC, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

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
  const pathname = usePathname();

  useEffect(() => {
    setQuizzSelected([]);
  }, [pathname]);

  const toggleQuizzSelection = useCallback((quizz: IAllQuizzResponse) => {
    setQuizzSelected(prevQuizzes =>
      prevQuizzes.find(q => q.id === quizz.id) ? prevQuizzes.filter(q => q.id !== quizz.id) : [...prevQuizzes, quizz],
    );
  }, []);

  const isQuizzSelected = useCallback(
    (quizz: IAllQuizzResponse) => {
      return selectedQuizzes.some(q => q.id === quizz.id);
    },
    [selectedQuizzes],
  );

  const resetResources = useCallback(() => {
    setQuizzSelected([]);
  }, []);

  const value = useMemo<IQuizzSelectedProviderContextType>(
    () => ({
      selectedQuizzes,
      toggleQuizzSelection,
      isQuizzSelected,
      resetResources,
    }),
    [selectedQuizzes, toggleQuizzSelection, isQuizzSelected, resetResources],
  );

  return <QuizzSelectedProviderContext.Provider value={value}>{children}</QuizzSelectedProviderContext.Provider>;
};
