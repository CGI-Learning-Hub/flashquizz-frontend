import { IChoice } from "@/types/model/IChoice.model";

import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketChoiceResultsResponse extends IWebsocketPayload {
  payload: {
    choices: IChoice[];
  };
}
