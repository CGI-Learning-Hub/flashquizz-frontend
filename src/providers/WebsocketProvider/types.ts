import { ReactNode } from "react";

export interface IWebSocketContextType {
  sendMessage: (message: string) => void;
  isConnected: boolean;
}

export interface IWebSocketProviderProps {
  code: string;
  children: ReactNode;
}
