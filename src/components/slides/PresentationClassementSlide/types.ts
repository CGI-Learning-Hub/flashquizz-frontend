import { IGame } from "@/types/model/IGame.model";
import { IQuizz } from "@/types/model/IQuizz.model";
import { IRank } from "@/types/model/IRank.model";

export interface IPresentationClassementTransformedSizes {
  titleFontSize: number;
  slidePadding: number;
  textFontSize: number;
  scale: number;
  podiumTextFontSize: number;
  podiumNumberFontSize: number;
  podiumHeight: number;
  podiumIconSize: number;
  podiumPadding: number;
  podiumGap: number;
  listItemTextFontSize: number;
  listItemIconSize: number;
  listItemPadding: number;
  podiumBorderLeftSize: number;
  listItemBorderRadius: number;
  listItemGap: number;
}

export interface IPresentationClassementSlideProps {
  quizz?: IQuizz;
  game?: IGame | null;
  currentQuestionNumber?: number;
  maxQuestionSize?: number;
  gameMembersSize?: number;
  rankingList: IRank[] | null;
  showNextQuestion: () => void;
  isFirstRanking?: boolean;
}
