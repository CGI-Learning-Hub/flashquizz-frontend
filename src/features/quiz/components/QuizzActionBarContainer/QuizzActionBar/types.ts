import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

export interface IQuizzActionBarProps {
  selectedTab: { name: string };
  selectedQuizzes: IAllQuizzResponse[];
  actions: {
    open: () => void;
    edit: () => void;
    duplicate: () => void;
    moveTrash: () => void;
    restore: () => void;
    deleteQuizz: () => void;
  };
}
