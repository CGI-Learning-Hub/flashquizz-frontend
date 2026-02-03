import { IRank } from "@/types/model/IRank.model";

export interface LeaderboardProps {
  rankings: IRank[];
}

export interface PodiumCardProps {
  ranking: IRank;
}

export interface LeaderboardCardProps {
  ranking: IRank;
  showPositionChange: boolean;
}
