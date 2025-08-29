/* eslint-disable @typescript-eslint/naming-convention */
import { IChoiceCount } from "@/types/model/IChoiceCount";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketAllResultsResponse extends IWebsocketPayload {
  payload: IChoiceCount[];
}
