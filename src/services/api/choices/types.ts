interface IChoice {
  title: string;
  isCorrect: boolean;
}

export interface ICreateChoicePayload {
  quizzId: string;
  questionId: number;
  body: IChoice;
}

export interface IUpdateChoicePayload extends ICreateChoicePayload {
  choiceId: number;
}

export interface IDeleteChoicePayload {
  quizzId: string;
  questionId: number;
  choiceId: number;
}
