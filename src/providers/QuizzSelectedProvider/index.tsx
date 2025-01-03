"use client";

import { createContext, FC, useContext, useEffect, useMemo, useState } from "react";
import { QuizzSelectedProviderContextType, QuizzSelectedProviderProps } from "./types";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

const QuizzSelectedProviderContext = createContext<QuizzSelectedProviderContextType | null>(null);

export const useQuizzSelectedProvider = () => {
  const context = useContext(QuizzSelectedProviderContext);
  if (!context) {
    throw new Error("useQuizzSelectedProvider must be used within a QuizzSelectedProvider");
  }
  return context;
};



export const QuizzSelectedProvider: FC<QuizzSelectedProviderProps> = ({ children }) => {

  const [quizzSelected, setQuizzSelected] = useState<AllQuizzResponse[]>([]);

  const toggleQuizzSelection = (quizz: AllQuizzResponse) => {
    setQuizzSelected(prev => 
      prev.find(q => q.id === quizz.id)
        ? prev.filter(q => q.id !== quizz.id)
        : [...prev, quizz]
    );
  };

  const isQuizzSelected = (quizz: AllQuizzResponse) => {
    return quizzSelected.some(q => q.id === quizz.id);
  };

  const resetResources = () => {
    setQuizzSelected([]);
  }

  const value = useMemo<QuizzSelectedProviderContextType>(
    () => ({
      quizzSelected,
      toggleQuizzSelection,
      isQuizzSelected,
      resetResources
    }),
    [quizzSelected]
  );

  return (
    <QuizzSelectedProviderContext.Provider value={value}>
      {children}
    </QuizzSelectedProviderContext.Provider>
  );
}
