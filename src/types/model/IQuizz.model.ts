import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";

import { IQuestion } from "./IQuestion.model";

export interface IQuizz {
  id: number;
  title: string;
  public: boolean;
  displayRanking: RANK;
  nbOfWinnersDisplayed: WINNERS;
  creationDate: Date;
  modificationDate: Date;
  authorId: string;
  deleted: boolean;
  image: string;
  questions: IQuestion[];
  gameActive?: string;
}
