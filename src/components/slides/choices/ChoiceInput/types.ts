import { Choice } from "@/types/model/Choice.model";

export interface ChoiceInputProps {
  choice: Choice;
  handleChoiceTitleChange: (id: number, title: string) => void;
  index: number;
}
