import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const stopGameMessage = JSON.stringify({
  type: IWebsocketResponseType.STOP,
  payload: {},
});
