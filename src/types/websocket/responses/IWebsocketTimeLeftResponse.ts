import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketTimeLeftResponse extends IWebsocketPayload {
  payload: {
    time: number;
  };
}
