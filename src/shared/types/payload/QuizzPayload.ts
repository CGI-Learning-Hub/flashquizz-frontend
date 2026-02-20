import { RANK } from "@/shared/enums/rank";
import { WINNERS } from "@/shared/enums/winners";

export interface IQuizzPayload {
  title: string;
  image: File;
  public: boolean;
  displayRanking: RANK;
  nbOfWinnersDisplayed: WINNERS;
}
