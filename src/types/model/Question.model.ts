import { QUESTION_TYPE } from "@/core/enum/questionType";

import { Choice } from "./Choice.model";

export interface Question {
  id: number;
  type: QUESTION_TYPE;
  order: number;
  title: string;
  time: number;
  poll: boolean;
  questionText: string;
  mediaFile: string;
  choices: Choice[];
}
