import { Rank } from "@/core/enum/rank";
import { Winners } from "@/core/enum/winners";

export interface Quizz {
  id: number;
  title: string;
  public: boolean;
  display_ranking: Rank;
  nb_winners_displayed: Winners;
  creation_date: Date;
  modification_date: Date;
  author_id: string;
  deleted: boolean;
  image: string;
}
