import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketMaxQuestionResponse extends IWebsocketPayload {
  payload: {
    maxQuestion: number;
  };
}
