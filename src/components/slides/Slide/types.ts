import { QuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { Question } from "@/types/model/Question.model";

export type SlideProps = {
  question: Question;
  isPreview?: boolean;
  currentQuestionInputs?: QuestionInputs | null;
};

export type PaperStyledProps = {
  padding: number;
};

export type AllTransformedSizes = {
  slidePadding: number;
  titleFontSize: number;
  questionFontSize: number;
  questionIconSize: number;
  flashQuizzFontSize: number;
  timerSize: number;
  timerStrokeWidth: number;
  timerFontSize: number;
  textFontSize: number;
  slideMinPadding: number;
  scale: number;
  questionTextFontSize: number;
};

export type QuestionIconContainerProps = {
  iconSize: number;
};
