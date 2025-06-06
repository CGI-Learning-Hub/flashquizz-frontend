import { ReactNode } from "react";

export interface IWebSocketContextType {
  sendMessage: (message: string) => void;
  isConnected: boolean;
}

export interface IWebSocketProviderProps {
  code: string;
  children: ReactNode;
}

export interface IWebsocketResponse {
  type: IWebsocketResponseType;
  content: string;
}

export enum IWebsocketResponseType {
  GAME_STARTED = "GAME_STARTED",
  PLAYER_JOINED = "PLAYER_JOINED",
  PLAYER_LEFT = "PLAYER_LEFT",
  ERROR = "ERROR",
}
