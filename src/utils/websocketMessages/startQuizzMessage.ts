import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const startQuizzMessage = JSON.stringify({
  type: IWebsocketResponseType.START_QUIZ,
  payload: {},
});
