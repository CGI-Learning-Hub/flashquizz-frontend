import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

export interface ChoiceCardProps {
  choice: IChoice;
  index: number;
  questionType: QuestionType;
  selected: boolean;
  onClick: (id: number) => void;
}

export interface StyledCardProps {
  borderColor: string;
  isSelected: boolean;
  isValidated: boolean;
}
