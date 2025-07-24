"use client";

import { useSession } from "next-auth/react";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { useWebSocketHandler } from "./hooks/useWebSocketHandler";
import { IWebSocketContextType, IWebSocketProviderProps } from "./types";

const WebSocketContext = createContext<IWebSocketContextType | null>(null);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) throw new Error("useWebSocket must be used within a WebSocketProvider");
  return context;
};

export const WebSocketProvider = ({ code, children }: IWebSocketProviderProps) => {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const { data } = useSession();

  useEffect(() => {
    if (!code) return;

    let isMounted = true;

    const socket = new WebSocket(
      `${process.env.NEXT_PUBLIC_API_SERVER_WS}/code/${code}${data?.user.id ? `?externalId=${data.user.id}` : ""}`,
    );

    socket.onopen = () => {
      if (isMounted) {
        setIsConnected(true);
        setWs(socket);
      }
    };

    socket.onerror = err => {
      console.error("WebSocket error:", err);
    };

    socket.onclose = event => {
      if (isMounted) {
        setIsConnected(false);
        setWs(null);
      }
    };

    return () => {
      isMounted = false;
      socket.close();
    };
  }, [code]);

  const sendMessage = useCallback(
    (msg: string) => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(msg);
      } else {
        console.warn("WebSocket not connected, current state:", ws?.readyState);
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
