import { Dispatch, SetStateAction } from "react";

import { Quizz } from "@/types/model/Quizz.model";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export interface QuizzActionBarProps {}

export interface QuizzActionBarProps {
  selectedTab: { name: string };
  quizzSelected: AllQuizzResponse[];
  modalOpen: boolean;
  modalQuizz: Quizz | undefined;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  actions: {
    edit: () => void;
    duplicate: () => void;
    moveTrash: () => void;
    restore: () => void;
    deleteQuizz: () => void;
  };
}
