import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketAllAnswerResponse extends IWebsocketPayload {
  payload: {
    allAnswersSize: number;
  };
}
