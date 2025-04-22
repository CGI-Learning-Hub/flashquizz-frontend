import { ReactNode } from "react";

import { IAllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface IQuizzSelectedProviderProps {
  children: ReactNode;
}

export interface IQuizzSelectedProviderContextType {
  selectedQuizzes: IAllQuizzResponse[];
  toggleQuizzSelection: (quizz: IAllQuizzResponse) => void;
  isQuizzSelected: (quizz: IAllQuizzResponse) => boolean;
  resetResources: () => void;
}
