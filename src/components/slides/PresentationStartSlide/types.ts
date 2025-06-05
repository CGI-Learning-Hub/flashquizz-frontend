import { IQuestion } from "@/types/model/Question.model";

export interface IPresentationStartTransformedSizes {
  textFontSize: number;
  questionIconSize: number;
  slidePadding: number;
}

export interface IPresentationStartSlideProps {
  question: IQuestion | null;
}
