import { IRank } from "@/types/model/IRank.model";

export interface IClassementProps {
  podiumHeight: number;
  podiumIconSize: number;
  podiumTextFontSize: number;
  podiumNumberFontSize: number;
  podiumPadding: number;
  podiumGap: number;
  listItemTextFontSize: number;
  listItemIconSize: number;
  listItemPadding: number;
  podiumBorderLeftSize: number;
  listItemBorderRadius: number;
  listItemGap: number;
  rankingList: IRank[];
}

export interface ITopCardProps {
  username: string;
  position: number;
  score: number;
  color: string;
  podiumIconSize: number;
  podiumTextFontSize: number;
  podiumNumberFontSize: number;
  podiumPadding: number;
  podiumBorderLeftSize: number;
  borderRadius: number;
}

export interface IResultItemProps {
  rank: IRank;
  listItemTextFontSize: number;
  listItemIconSize: number;
  listItemPadding: number;
  borderLeftSize: number;
  borderRadius: number;
}
