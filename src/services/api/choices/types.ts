export interface IUpdateAllChoicesPayload {
  quizzId: string;
  questionId: number;
  body: IChoiceRequest[];
}

export interface IChoiceRequest {
  title: string;
  isCorrect: boolean;
}
