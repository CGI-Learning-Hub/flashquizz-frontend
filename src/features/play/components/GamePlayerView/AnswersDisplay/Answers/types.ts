import { QuestionType } from "@/shared/enums/questionType";
import { IChoice } from "@/shared/types/model/IChoice.model";

export interface IAnswerSelectorProps {
  choices: IChoice[];
  questionType: QuestionType;
  selectedChoiceIds: number[];
  onChoiceClick: (id: number) => void;
  handleValidate: () => void;
  isValidated: boolean;
}
