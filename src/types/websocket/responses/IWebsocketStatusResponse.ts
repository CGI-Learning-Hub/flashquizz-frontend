import { IQuizGameState } from "@/core/enum/gameState";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketStatusResponse extends IWebsocketPayload {
  payload: {
    status: IQuizGameState;
  };
}
