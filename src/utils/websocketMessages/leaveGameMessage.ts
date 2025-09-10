import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const leaveGameMessage = JSON.stringify({
  type: IWebsocketResponseType.LEAVE,
  payload: {},
});
