import { TFunction } from "i18next";

import { Question } from "@/types/model/Question.model";

export interface SortableQuestionItemProps {
  question: Question;
  index: number;
  currentQuestion: Question | null;
  setShowFirstSlide: (show: boolean) => void;
  setCurrentQuestionFile: (file: File | null) => void;
  setCurrentQuestion: (question: Question) => void;
  t: TFunction;
}
