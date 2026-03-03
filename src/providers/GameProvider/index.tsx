"use client";

import { useSession } from "next-auth/react";
import { FC, createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";

import { GameStep } from "@/core/enum/gameStep";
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
    currentStep: session ? GameStep.WAITING : GameStep.PLAYER_ACCESS,
  }));

  const hasJoinedRef = useRef(false);

  const handleMessage = (msgEvent: MessageEvent<string>) => {
    const message = parseWebSocketMessage(msgEvent.data);
    if (!message) return;

    if (!isAuthor && gameState.currentStep === GameStep.PLAYER_ACCESS && message.type !== WebSocketMessageType.JOIN) {
      return;
    }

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

  const join = (payload: JoinMessagePayload) => {
    sendWsMessage({
      type: WebSocketMessageType.JOIN,
      payload,
    });
    hasJoinedRef.current = true;
  };

  const joinAsPlayer = () => {
    const storedUser = localStorage.getItem(`user:${code}`);

    if (!game?.quizz.public && !storedUser) return; // private quizzes are first joined from PlayerPseudo component
    if (storedUser) {
      try {
        join(JSON.parse(storedUser) as JoinMessagePayload);
      } catch (error) {
        console.error("Failed to parse stored user data:", error);
      }
    } else if (session) {
      join({
        username: session.user.name,
        externalId: session.user.id,
      });
    }
  };

  useEffect(() => {
    if (game && readyState === ReadyState.OPEN && !hasJoinedRef.current) {
      if (isAuthor) {
        join({
          username: session.user.name,
          externalId: session.user.id,
        });
      } else {
        joinAsPlayer();
      }
    }
  }, [game, readyState, hasJoinedRef]);

  const stop = () => {
    sendWsMessage({
      type: WebSocketMessageType.STOP,
    });
  };

  const leave = () => {
    sendWsMessage({
      type: WebSocketMessageType.LEAVE,
    });
  };

  const value = useMemo<GameContextValue>(
    () => ({
      code,
      game,
      isAuthor,
      isGameError: isError,
      ...gameState,
      join,
      leave,
      sendWsMessage,
      stop,
    }),
    [code, game, gameState, isAuthor, isError, session, join, leave, sendWsMessage, stop],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
