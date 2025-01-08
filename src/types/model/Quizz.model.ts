import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";

import { Question } from "./Question.model";

export interface Quizz {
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
  questions: Question[];
}
