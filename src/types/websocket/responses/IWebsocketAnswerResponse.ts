import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketAnswerResponse extends IWebsocketPayload {
  payload: {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    choiceId: number[];
  };
}
