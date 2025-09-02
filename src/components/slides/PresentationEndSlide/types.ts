import { IQuizz } from "@/types/model/IQuizz.model";

export interface IPresentationEndTransformedSizes {
  textFontSize: number;
  subTextFontSize: number;
  scale: number;
  slideGap: number;
}

export interface IPresentationEndSlide {
  quizz?: IQuizz;
  showResult?: () => void;
}
