import { IQuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { IQuestion } from "@/types/model/IQuestion.model";

export type SlideProps = {
  code?: string;
  question: IQuestion | null;
  isPreview?: boolean;
  currentQuestionInputs?: IQuestionInputs | null;
  showTimer?: boolean;
  showResults?: () => void;
  allAnswersSize?: number;
  allPlayersSize?: number;
  maxQuestionSize?: number;
  currentQuestionNumber?: number;
  showNextQuestion?: () => void;
};

export type IPaperStyledProps = {
  padding: number;
};

export type IAllTransformedSizes = {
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
