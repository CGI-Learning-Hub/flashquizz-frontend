"use client";

import { useSession } from "next-auth/react";
import { FC, createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";

import { ANONYMOUS } from "@/core/consts/const";
import { IQuizGameState } from "@/core/enum/gameState";
import { useGetGameByCodeQuery } from "@/services/api/game";

import { useEnvironment } from "../EnvironmentProvider";
import { gameReducer, initialGameState } from "./gameReducer";
import {
  GameContextValue,
  GameProviderProps,
  JoinMessagePayload,
  WebSocketClientMessage,
  WebSocketMessageType,
} from "./types";
import { mapWebSocketToAction, parseWebSocketMessage } from "./websocketMapper";

const GameContext = createContext<GameContextValue | null>(null);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: FC<GameProviderProps> = ({ children, code }) => {
  const environment = useEnvironment();
  const { data: session } = useSession();
  const { currentData: game, isError } = useGetGameByCodeQuery(code);
  const isAuthor = !!game && game.quizz.authorId === session?.user.id;

  const [gameState, dispatch] = useReducer(gameReducer, initialGameState, initial => ({
    ...initial,
    currentStep: session ? IQuizGameState.WAITING : IQuizGameState.PLAYER_ACCESS,
  }));

  const hasJoinedRef = useRef(false);

  const handleMessage = (msgEvent: MessageEvent<string>) => {
    const message = parseWebSocketMessage(msgEvent.data);
    if (!message) return;

    if (message.type === WebSocketMessageType.JOIN) {
      localStorage.setItem(`user:${code}`, JSON.stringify(message.payload));
    }

    const action = mapWebSocketToAction(message);
    if (action) dispatch(action);
  };

  const { sendMessage, readyState } = useWebSocket(
    `${environment.apiServerWs}/code/${code}${session?.user.id ? `?externalId=${session.user.id}` : ""}`,
    {
      onOpen: () => {
        console.log("WebSocket connected");
      },
      onClose: () => {
        console.log("WebSocket disconnected");
        hasJoinedRef.current = false;
      },
      onMessage: handleMessage,
      onError: (error: Event) => {
        console.error("WebSocket error:", error);
      },
      reconnectInterval: 1000,
      reconnectAttempts: 10,
      share: true,
      shouldReconnect: () => true,
    },
  );

  const sendWsMessage = useCallback(
    (message: WebSocketClientMessage) => {
      sendMessage(JSON.stringify(message));
    },
    [sendMessage],
  );

  const joinGameAsAuthor = () => {
    sendWsMessage({
      type: WebSocketMessageType.JOIN,
      payload: {
        username: session?.user.name ?? "Author",
        externalId: session?.user.id,
      },
    });
    hasJoinedRef.current = true;
  };

  const joinGameAsPlayer = () => {
    const storedUser = localStorage.getItem(`user:${code}`);

    if (storedUser || session) {
      try {
        sendWsMessage({
          type: WebSocketMessageType.JOIN,
          payload: storedUser
            ? (JSON.parse(storedUser) as JoinMessagePayload)
            : {
                username: session?.user.name ?? ANONYMOUS,
                id: undefined,
                externalId: session?.user.id,
              },
        });
        hasJoinedRef.current = true;
      } catch (error) {
        console.error("Failed to parse stored user data:", error);
      }
    }
  };

  useEffect(() => {
    if (readyState === ReadyState.OPEN && !hasJoinedRef.current) {
      if (isAuthor) {
        joinGameAsAuthor();
      } else {
        joinGameAsPlayer();
      }
    }
  }, [readyState, hasJoinedRef]);

  const stop = () => {
    sendWsMessage({
      type: WebSocketMessageType.STOP,
    });
  };

  const leave = () => {
    sendWsMessage({
      type: WebSocketMessageType.LEAVE,
    });
    localStorage.removeItem(`user:${code}`);
  };

  const value = useMemo<GameContextValue>(
    () => ({
      game,
      isAuthor,
      isGameError: isError,
      ...gameState,
      leave,
      sendWsMessage,
      stop,
    }),
    [game, gameState, isAuthor, isError, session, leave, sendWsMessage, stop],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
