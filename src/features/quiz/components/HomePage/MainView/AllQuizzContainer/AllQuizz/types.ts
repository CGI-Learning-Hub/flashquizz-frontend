import { ReactNode } from "react";

import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

export interface IAllQuizzProps {
  quizzes?: Array<IAllQuizzResponse>;
  hasMoreQuizzes: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
  emptyState: ReactNode;
  title: string;
  icon?: ReactNode;
}
