import { IRank } from "@/types/model/IRank.model";

export interface IClassementProps {
  rankingList: IRank[];
}
export interface ITopCardProps {
  rank: IRank;
}

export interface IResultItemProps {
  rank: IRank;
  showPositionChange: boolean;
}
