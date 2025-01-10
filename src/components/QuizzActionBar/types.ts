import { Dispatch, SetStateAction } from "react";

import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface QuizzActionBarProps {}

export interface QuizzActionBarProps {
  selectedTab: { name: string };
  quizzSelected: AllQuizzResponse[];
  modalOpen: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  actions: {
    edit: () => void;
    duplicate: () => void;
    moveTrash: () => void;
    restore: () => void;
    deleteQuizz: () => void;
  };
}
