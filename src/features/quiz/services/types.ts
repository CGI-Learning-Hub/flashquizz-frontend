import { QuestionType } from "@/shared/enums/questionType";
import { IChoice } from "@/shared/types/model/IChoice.model";

export type QuestionResponse = {
  id: number;
  type: QuestionType;
  orderNum: number;
  title: string;
  time: number;
  poll: boolean;
  scoreable: boolean;
  questionText: string;
  mediaFile: string | null;
  mediaType: string | null;
  choices: IChoice[];
};

interface IChoiceRequest {
  title: string;
  isCorrect: boolean;
}

export interface IUpdateAllChoicesPayload {
  quizzId: string;
  questionId: number;
  body: IChoiceRequest[];
}
