import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const showRankingMessage = JSON.stringify({
  type: IWebsocketResponseType.START_RANKING,
  payload: {},
});
