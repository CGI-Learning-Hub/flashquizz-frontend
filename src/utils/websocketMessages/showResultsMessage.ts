import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const showResultsMessage = JSON.stringify({
  type: IWebsocketResponseType.START_RESULTS,
  payload: {},
});
