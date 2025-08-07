import { IQuizGameState } from "@/core/enum/gameState";

import { IGameQuestion } from "./IGameQuestion";
import { IQuizz } from "./IQuizz.model";

export interface IGame {
  code: string;
  startedDate: Date | null;
  finishedDate: Date | null;
  quizz: IQuizz;
  status: IQuizGameState;
  orderNum: number;
  createdDate: Date;
  gameQuestions: IGameQuestion[];
}
