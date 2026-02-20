import { QuestionType } from "@/shared/enums/questionType";
import { IChoice } from "@/shared/types/model/IChoice.model";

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
