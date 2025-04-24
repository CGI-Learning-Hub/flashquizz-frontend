import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/Choice.model";

export interface IDisplaySelectedChoices {
  isFinished: boolean;
  isValidated: boolean;
  selectedChoices: IChoice[];
  questionType: QuestionType;
  choices: IChoice[];
}
