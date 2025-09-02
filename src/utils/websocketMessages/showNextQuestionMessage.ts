import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const showNextQuestionMessage = JSON.stringify({
  type: IWebsocketResponseType.NEXT_QUESTION,
  payload: {},
});
