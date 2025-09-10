"use client";

import { useSession } from "next-auth/react";
import React, { createContext, useContext, useMemo } from "react";
import { default as useWebSocketFlashquizz } from "react-use-websocket";

import { useEnvironment } from "../EnvironmentProvider";
import { useWebSocketHandler } from "./hooks/useWebSocketHandler";
import { IWebSocketContextType, IWebSocketProviderProps } from "./types";

const WebSocketContext = createContext<IWebSocketContextType | null>(null);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) throw new Error("useWebSocket must be used within a WebSocketProvider");
  return context;
};

export const WebSocketProvider = ({ code, children }: IWebSocketProviderProps) => {
  const environment = useEnvironment();
  const { data } = useSession();

  const { sendMessage, lastMessage, readyState } = useWebSocketFlashquizz(
    `${environment.apiServerWs}/code/${code}${data?.user.id ? `?externalId=${data.user.id}` : ""}`,
    {
      onOpen: () => {
        console.log("WebSocket connected");
      },
      onClose: () => {
        console.log("WebSocket disconnected");
      },
      onError: (error: Event) => {
        console.error("WebSocket error:", error);
      },
      reconnectInterval: 3000,
      reconnectAttempts: 10,
      share: true,
      shouldReconnect: () => true,
    },
  );

  useWebSocketHandler(lastMessage);

  const value: IWebSocketContextType = useMemo(
    () => ({
      sendMessage,
      readyState,
    }),
    [readyState],
  );

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
};
