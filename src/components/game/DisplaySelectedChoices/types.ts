import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

export interface IDisplaySelectedChoices {
  isTimerFinished: boolean;
  isValidated: boolean;
  selectedChoices: number[];
  questionType: QuestionType;
  choices: IChoice[] | null;
}
