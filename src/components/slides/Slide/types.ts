import { IQuestion } from "@/types/model/IQuestion.model";

export type SlideProps = {
  code?: string;
  question: IQuestion | null;
  isPreview?: boolean;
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
