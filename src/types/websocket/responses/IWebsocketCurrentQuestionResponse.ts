import { IQuestion } from "@/types/model/IQuestion.model";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketCurrentQuestionResponse extends IWebsocketPayload {
  payload: {
    question: IQuestion;
  };
}
