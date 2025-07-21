import { IUserGame } from "@/types/model/IUserGame.model";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketMembersResponse extends IWebsocketPayload {
  payload: {
    members: IUserGame[];
  };
}
