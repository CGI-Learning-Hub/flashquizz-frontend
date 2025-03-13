import { ReactNode, SetStateAction } from "react";

import { Question } from "@/types/model/Question.model";

export interface CurrentSlideProviderProps {
  children: ReactNode;
}

export type CurrentSlideProviderContextType = {
  currentQuestion: Question | null;
  setCurrentQuestion: (question: Question | null) => void;
  currentQuestionFile: File | null;
  setCurrentQuestionFile: (file: File | null) => void;
  showFirstSlide: boolean;
  setShowFirstSlide: (show: boolean) => void;
  hasUploadFile: boolean;
  setHasUploadFile: (value: SetStateAction<boolean>) => void;
};
