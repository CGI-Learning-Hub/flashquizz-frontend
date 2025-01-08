import { ReactNode } from "react";

import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface QuizzSelectedProviderProps {
  children: ReactNode;
}

export interface QuizzSelectedProviderContextType {
  quizzSelected: AllQuizzResponse[];
  toggleQuizzSelection: (quizz: AllQuizzResponse) => void;
  isQuizzSelected: (quizz: AllQuizzResponse) => boolean;
  resetResources: () => void;
}
