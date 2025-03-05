import { ReactNode } from "react";

import { Question } from "@/types/model/Question.model";

export interface ChoiceProviderProps {
  children: ReactNode;
}

export type ChoiceProviderContextType = {
  newChoiceTitle: string;
  setNewChoiceTitle: (title: string) => void;
  handleAddChoice: () => Question["choices"][number] | undefined;
  handleAddUniqueChoice: () => void;
  handleChoiceTitleChange: (id: number, title: string) => void;
  handleDeleteChoice: (id: number) => void;
  setUniqueCorrectAnswer: (id: number) => void;
  setMultipleCorrectAnswer: (id: number) => void;
};
