import { IQuizz } from "@/types/model/Quizz.model";

export interface ICreateGamePayload {
  quizzId: string;
}

export interface IGame {
  code: string;
  startedDate: Date | null;
  finishedDate: Date | null;
  quizz: IQuizz;
  orderNum: number;
  createdDate: Date;
  gameQuestions: IGameQuestion[];
}

export interface IGameQuestion {
  id: number;
  orderNum: number;
  beginDate: Date | null;
}
