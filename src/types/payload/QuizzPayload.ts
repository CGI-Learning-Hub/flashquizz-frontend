import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";

export interface QuizzPayload {
  title: string;
  image: File;
  public: boolean;
  display_ranking: RANK;
  nb_winners_displayed: WINNERS;
}
