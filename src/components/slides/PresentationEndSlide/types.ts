import { IGame } from "@/types/model/IGame.model";
import { IRank } from "@/types/model/IRank.model";

export interface IPresentationEndTransformedSizes {
  textFontSize: number;
  subTextFontSize: number;
  scale: number;
  slideGap: number;
}

export interface IPresentationEndSlide {
  showRanking?: () => void;
  gameMembersSize?: number;
  game?: IGame | null;
  rankingList: IRank[] | null;
}
