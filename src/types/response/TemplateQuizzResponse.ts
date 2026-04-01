import { IAllQuizzResponse } from "./AllQuizzResponse";

export interface ITemplateQuizzResponse {
  id: number;
  description: string;
  quizz: IAllQuizzResponse;
}
