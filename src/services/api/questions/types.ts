import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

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
  colorPalette?: ColorPalette;
  maxWords?: number;
};
