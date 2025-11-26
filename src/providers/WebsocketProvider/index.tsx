"use client";

import { useSession } from "next-auth/react";
import React, { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { ReadyState, default as useWebSocketFlashquizz } from "react-use-websocket";

import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketJoinPayload, IWebsocketJoinResponse } from "@/types/websocket/responses/IWebsocketResponse";

import { useEnvironment } from "../EnvironmentProvider";
import { useGameProvider } from "../GameProvider";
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
  const { isAuthor } = useGameProvider();
  const hasJoinedRef = useRef(false);
  const previousReadyStateRef = useRef<ReadyState>(ReadyState.CONNECTING);
  const wasDisconnectedRef = useRef(false);

  const { sendMessage, lastMessage, readyState } = useWebSocketFlashquizz(
    `${environment.apiServerWs}/code/${code}${data?.user.id ? `?externalId=${data.user.id}` : ""}`,
    {
      onOpen: () => {
        console.log("WebSocket connected");
      },
      onClose: () => {
        console.log("WebSocket disconnected");
        hasJoinedRef.current = false;
        wasDisconnectedRef.current = true;
      },
      onError: (error: Event) => {
        console.error("WebSocket error:", error);
      },
      reconnectInterval: 1000,
      reconnectAttempts: 10,
      share: true,
      shouldReconnect: () => true,
    },
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && wasDisconnectedRef.current) {
        console.log("Page visible after disconnection, forcing reconnection");
        hasJoinedRef.current = false;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const isReconnection =
      previousReadyStateRef.current !== ReadyState.OPEN && readyState === ReadyState.OPEN && hasJoinedRef.current;

    if (readyState === ReadyState.OPEN && (!hasJoinedRef.current || isReconnection)) {
      const storedUser = localStorage.getItem(`user:${code}`);

      if (storedUser && !isAuthor) {
        try {
          const userData = JSON.parse(storedUser) as IWebsocketJoinResponse["payload"];

          const joinMessage: IWebsocketJoinPayload = {
            type: IWebsocketResponseType.JOIN,
            payload: {
              username: userData.username,
              color: userData.color,
              id: userData.id.toString(),
              externalId: data?.user.id,
            },
          };

          console.log(isReconnection ? "Reconnecting with JOIN message" : "Initial JOIN message", joinMessage);
          sendMessage(JSON.stringify(joinMessage));
          hasJoinedRef.current = true;
          wasDisconnectedRef.current = false;
        } catch (error) {
          console.error("Failed to parse stored user data:", error);
        }
      } else if (isAuthor) {
        const joinMessage: IWebsocketJoinPayload = {
          type: IWebsocketResponseType.JOIN,
          payload: {
            username: data?.user.name ?? "Author",
            externalId: data?.user.id,
          },
        };

        console.log(
          isReconnection ? "Author reconnecting with JOIN message" : "Author initial JOIN message",
          joinMessage,
        );
        sendMessage(JSON.stringify(joinMessage));
        hasJoinedRef.current = true;
        wasDisconnectedRef.current = false;
      }
    }

    previousReadyStateRef.current = readyState;
  }, [readyState, code, sendMessage, data?.user.id, data?.user.name, isAuthor]);

  useWebSocketHandler(lastMessage);

  const value: IWebSocketContextType = useMemo(
    () => ({
      sendMessage,
      readyState,
    }),
    [readyState, sendMessage],
  );

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
};
