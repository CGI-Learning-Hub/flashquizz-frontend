import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { ReactNode } from "react";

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
}