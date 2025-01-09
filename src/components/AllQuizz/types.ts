import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface AllQuizzProps {
  quizzes?: Array<AllQuizzResponse>;
  hasMoreQuizzes: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
  EmptyStateComponent: React.ReactNode;
  title: string;
  icon?: React.ReactNode;
}
