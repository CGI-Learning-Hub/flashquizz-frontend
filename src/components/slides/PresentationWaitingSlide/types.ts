import { IGame } from "@/types/model/IGame.model";

export interface IPresentationWaitingSlideProps {
  title: string;
  timerDuration?: number;
  gameMembersSize?: number;
  game: IGame | null;
  maxQuestionSize?: number;
  currentQuestionNumber?: number;
}

export interface IPresentationWaitingTransformedSizes {
  textFontSize: number;
  timerSize: number;
  slidePadding: number;
  timerStrokeWidth: number;
}
