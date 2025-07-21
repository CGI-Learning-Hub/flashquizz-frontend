import { IWebsocketPayload } from "../IWebsocketPayload";

export interface IWebsocketJoinPayload extends IWebsocketPayload {
  payload: {
    username: string;
    color?: string;
    externalId?: string;
    id?: string;
  };
}

export interface IWebsocketJoinOnlyPayload {
  username: string;
  color?: string;
  externalId?: string;
  id?: string;
  code: string;
}

export interface IWebsocketJoinResponse extends IWebsocketPayload {
  payload: {
    id: number;
    username: string;
    color?: string;
    externalId?: string;
  };
}

export type IAllWebsocketResponses = IWebsocketJoinPayload | IWebsocketPayload;
