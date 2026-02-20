import { ReactNode } from "react";

import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

export interface IQuizzSelectedProviderProps {
  children: ReactNode;
}

export interface IQuizzSelectedProviderContextType {
  selectedQuizzes: IAllQuizzResponse[];
  toggleQuizzSelection: (quizz: IAllQuizzResponse) => void;
  isQuizzSelected: (quizz: IAllQuizzResponse) => boolean;
  resetResources: () => void;
}
