import { MEDIA_TYPE } from "@/core/enum/mediaType";
import { QUESTION_TYPE } from "@/core/enum/questionType";

import { Choice } from "./Choice.model";

export interface Question {
  id: number;
  type: QUESTION_TYPE;
  orderNum: number;
  title: string;
  time: number;
  poll: boolean;
  points: boolean;
  questionText: string;
  mediaFile: string | null;
  mediaType: MEDIA_TYPE | null;
  completeMediaType: string | null;
  choices: Choice[];
}
