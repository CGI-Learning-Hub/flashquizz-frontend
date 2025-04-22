import { QuestionType } from "@/core/enum/questionType";
import { Choice } from "@/types/model/Choice.model";

export interface IAnswerSelectorProps {
  choices: Choice[];
  questionType: QuestionType;
  selectedChoices: number[];
  onChoiceClick: (id: number) => void;
  handleValidate?: () => void;
  isValidated: boolean;
}

export interface IChoicePaperProps {
  isSelected: boolean;
  letterColor: string;
  isValidated?: boolean;
}
