import { RANK } from "@/shared/enums/rank";
import { WINNERS } from "@/shared/enums/winners";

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
