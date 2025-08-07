import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const showResultsMessage = JSON.stringify({
  type: IWebsocketResponseType.END_QUESTION_TIME,
  payload: {},
});
