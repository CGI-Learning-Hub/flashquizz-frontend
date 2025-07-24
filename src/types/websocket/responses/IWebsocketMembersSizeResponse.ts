import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketMembersSizeResponse extends IWebsocketPayload {
  payload: {
    members: number;
  };
}
