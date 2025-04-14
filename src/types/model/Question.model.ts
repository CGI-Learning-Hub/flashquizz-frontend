import { MEDIA_TYPE } from "@/core/enum/mediaType";
import { QuestionType } from "@/core/enum/questionType";

import { Choice } from "./Choice.model";

export interface Question {
  id: number;
  type: QuestionType;
  orderNum: number;
  title: string;
  time: number;
  poll: boolean;
  scoreable: boolean;
  questionText: string;
  mediaFile: string | null;
  mediaType: MEDIA_TYPE | null;
  completeMediaType: string | null;
  choices: Choice[];
}
