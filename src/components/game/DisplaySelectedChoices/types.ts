import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

export interface IDisplaySelectedChoices {
  isTimerFinished: boolean;
  isValidated: boolean;
  selectedChoices: IChoice[];
  questionType: QuestionType;
  choices: IChoice[];
}
