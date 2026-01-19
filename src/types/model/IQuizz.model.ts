import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";

export interface IQuizz {
  id: number;
  title: string;
  public: boolean;
  displayRanking: RANK;
  nbOfWinnersDisplayed: WINNERS;
  creationDate: Date;
  modificationDate: Date;
  authorId: string;
  trash: boolean;
  image: string;
  questions: number;
  gameActive?: string;
}
