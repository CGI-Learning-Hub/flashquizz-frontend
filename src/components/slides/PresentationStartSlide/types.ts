import { IQuestion } from "@/types/model/IQuestion.model";

export interface IPresentationStartTransformedSizes {
  textFontSize: number;
  questionIconSize: number;
  slidePadding: number;
}

export interface IPresentationStartSlideProps {
  question: IQuestion | null;
  maxQuestionSize?: number;
  gameMembersSize: number;
  quizzTitle?: string;
}
