import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { ReactNode } from "react";

export interface QuizzSelectedProviderProps {
  children: ReactNode;
}

export interface QuizzSelectedProviderContextType {
  quizzSelected: AllQuizzResponse[];
  toggleQuizzSelection: (quizz: AllQuizzResponse) => void;
  isQuizzSelected: (quizz: AllQuizzResponse) => boolean;
  resetResources: () => void;
}