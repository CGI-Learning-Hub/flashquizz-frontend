import { MediaType } from "@/core/enum/mediaType";
import { QuestionType } from "@/core/enum/questionType";

import { IChoice } from "./Choice.model";

export interface IQuestion {
  id: number;
  type: QuestionType;
  orderNum: number;
  title: string;
  time: number;
  poll: boolean;
  scoreable: boolean;
  questionText: string;
  mediaFile: string | null;
  mediaType: MediaType | null;
  completeMediaType: string | null;
  choices: IChoice[];
}
