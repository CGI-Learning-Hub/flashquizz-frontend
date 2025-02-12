import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface QuizzActionBarProps {}

export interface QuizzActionBarProps {
  selectedTab: { name: string };
  quizzSelected: AllQuizzResponse[];
  actions: {
    open: () => void;
    edit: () => void;
    duplicate: () => void;
    moveTrash: () => void;
    restore: () => void;
    deleteQuizz: () => void;
  };
}
