import { ReactNode } from "react";
import { ReadyState } from "react-use-websocket";

export interface IWebSocketContextType {
  sendMessage: (message: string) => void;
  readyState: ReadyState;
}

export interface IWebSocketProviderProps {
  code: string;
  children: ReactNode;
}
