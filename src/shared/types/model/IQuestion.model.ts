import { MediaType } from "@/shared/enums/mediaType";
import { QuestionType } from "@/shared/enums/questionType";

import { IChoice } from "./IChoice.model";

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
  begin?: Date | null;
}
