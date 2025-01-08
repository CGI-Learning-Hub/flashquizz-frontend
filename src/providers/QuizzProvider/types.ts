import { ReactNode } from "react";

import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface QuizzProviderProps {
  children: ReactNode;
}

export type QuizzProviderContextType = {
  quizzes: AllQuizzResponse[] | undefined;
  search: string | null;
  hasMoreQuizzes: boolean;
  isLoading: boolean;
  loadMoreQuizzes: () => void;
  handleSearch: (newSearch: string) => void;
  refreshSearch: () => void;
  resetSearch: () => void;
  refetchSearch: () => void;
};
