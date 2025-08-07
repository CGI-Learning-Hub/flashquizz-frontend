import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketAnswerResponse extends IWebsocketPayload {
  payload: {
    choiceId: number[];
  };
}
