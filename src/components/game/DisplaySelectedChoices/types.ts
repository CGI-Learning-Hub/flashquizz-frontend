import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";
import { IQuestion } from "@/types/model/IQuestion.model";

export interface IDisplaySelectedChoices {
  isTimerFinished: boolean;
  isValidated: boolean;
  selectedChoices: number[];
  questionType: QuestionType;
  choices: IChoice[] | null;
  currentQuestion: IQuestion | null;
}
