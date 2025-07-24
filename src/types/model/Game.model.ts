import { IGameQuestion } from "./IGameQuestion";
import { IQuizz } from "./IQuizz.model";

export interface IGame {
  code: string;
  startedDate: Date | null;
  finishedDate: Date | null;
  quizz: IQuizz;
  orderNum: number;
  createdDate: Date;
  gameQuestions: IGameQuestion[];
}
