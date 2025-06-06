"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { useWebSocketHandler } from "./hooks/useWebSocketHandler";
import { IWebSocketContextType, IWebSocketProviderProps } from "./types";

const WebSocketContext = createContext<IWebSocketContextType | null>(null);

export const useWebSocketContext = () => {
  const context = useContext(WebSocketContext);
  if (!context) throw new Error("useWebSocketContext must be used within a WebSocketProvider");
  return context;
};

export const WebSocketProvider = ({ code, children }: IWebSocketProviderProps) => {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!code) return;
    const socket = new WebSocket(`${process.env.NEXT_PUBLIC_API_SERVER_WS}/code/${code}`);
    setWs(socket);

    socket.onopen = () => {
      setIsConnected(true);
    };

    socket.onerror = err => {
      console.error("WebSocket error:", err);
    };

    socket.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      socket.close();
    };
  }, [code]);

  const sendMessage = useCallback(
    (msg: string) => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(msg);
      } else {
        console.warn("WebSocket not connected");
      }
    },
    [ws],
  );

  useWebSocketHandler(ws);

  const value: IWebSocketContextType = useMemo(
    () => ({
      sendMessage,
      isConnected,
    }),
    [isConnected],
  );

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
};
