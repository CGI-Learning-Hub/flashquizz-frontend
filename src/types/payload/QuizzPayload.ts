import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";

export interface IQuizzPayload {
  title: string;
  image: File;
  public: boolean;
  displayRanking: RANK;
  nbOfWinnersDisplayed: WINNERS;
}
