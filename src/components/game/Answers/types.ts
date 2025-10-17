import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

export interface IAnswerSelectorProps {
  choices: IChoice[];
  isMobile: boolean;
  questionType: QuestionType;
  selectedChoices: IChoice[];
  onChoiceClick: (id: number) => void;
  handleValidate: () => void;
  isValidated: boolean;
}

export interface IChoicePaperProps {
  isSelected: boolean;
  letterColor: string;
  isValidated?: boolean;
}
