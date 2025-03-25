import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Choice } from "@/types/model/Choice.model";

export type QuestionResponse = {
  id: number;
  type: QUESTION_TYPE;
  orderNum: number;
  title: string;
  time: number;
  poll: boolean;
  points: boolean;
  questionText: string;
  mediaFile: string | null;
  mediaType: string | null;
  choices: Choice[];
};
