/* eslint-disable @typescript-eslint/naming-convention */
import { IRank } from "@/types/model/IRank.model";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketRankingResponse extends IWebsocketPayload {
  payload: IRank[];
}
