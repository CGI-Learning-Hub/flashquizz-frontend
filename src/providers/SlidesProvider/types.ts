import { ReactNode, RefObject } from "react";

import { Question } from "@/types/model/Question.model";

export interface SlidesProviderProps {
  children: ReactNode;
}

export type SlidesProviderContextType = {
  questions: Question[];
  quizzId: string;
  handleCreateQuestion: () => void;
  addSlideButtonRef: RefObject<HTMLButtonElement>;
};
