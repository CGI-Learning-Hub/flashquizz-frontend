import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketAllPlayerResponse extends IWebsocketPayload {
  payload: {
    allPlayersSize: number;
  };
}
