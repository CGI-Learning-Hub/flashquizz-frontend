"use client";

import { useSession } from "next-auth/react";
import { FC, createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";

import { GameStep } from "@/core/enum/gameStep";
import { QuestionType } from "@/core/enum/questionType";
import { useGetGameByCodeQuery } from "@/services/api/game";

import { useEnvironment } from "../EnvironmentProvider";
import { gameReducer, initialGameState } from "./gameReducer";
import { clearAllGames, loadUser, saveUser } from "./storage";
import {
  ConnectionStatus,
  GameContextValue,
  GameProviderProps,
  JoinMessagePayload,
  WebSocketClientMessage,
  WebSocketMessageType,
} from "./types";
import { useReconnectToast } from "./useReconnectToast";
import { mapWebSocketToAction, parseWebSocketMessage } from "./websocketMapper";

export const MAX_RECONNECT_ATTEMPTS = 10;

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

  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("connected");
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState);

  const hasJoinedRef = useRef(false);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const acquireWakeLock = async () => {
    if (!("wakeLock" in navigator)) return;
    try {
      wakeLockRef.current = await navigator.wakeLock.request("screen");
    } catch (err) {
      console.warn("Wake lock failed:", err);
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockRef.current) {
      await wakeLockRef.current.release();
      wakeLockRef.current = null;
    }
  };

  const maxWords = gameState.currentQuestion?.maxWords ?? 1;
  const isAnswered =
    (gameState.validatedAnswers?.length ?? 0) > 0 ||
    (gameState.currentQuestion?.type === QuestionType.WORD_CLOUD &&
      maxWords !== -1 &&
      gameState.wordCloudSubmitCount >= maxWords);

  const handleMessage = (msgEvent: MessageEvent<string>) => {
    const message = parseWebSocketMessage(msgEvent.data);
    if (!message) return;

    if (!isAuthor && gameState.currentStep === GameStep.PLAYER_ACCESS && message.type !== WebSocketMessageType.JOIN) {
      return;
    }

    if (message.type === WebSocketMessageType.JOIN) {
      saveUser(code, message.payload);
    }

    if (
      message.type === WebSocketMessageType.STATUS &&
      [GameStep.QUIZ_ENDED, GameStep.STOPPED].includes(message.payload.status)
    ) {
      void releaseWakeLock();
    }

    const action = mapWebSocketToAction(message);
    if (action) dispatch(action);
  };

  const { sendMessage, readyState } = useWebSocket(
    `${environment.apiServerWs}/code/${code}${session?.user.id ? `?externalId=${session.user.id}` : ""}`,
    {
      share: true,
      onOpen: () => {
        setConnectionStatus("connected");
      },
      onClose: () => {
        hasJoinedRef.current = false;
        void releaseWakeLock();
        setConnectionStatus("reconnecting_1");
      },
      onMessage: handleMessage,
      onError: (error: Event) => {
        console.error("WebSocket error:", error);
      },
      shouldReconnect: () => true,
      onReconnectStop: () => {
        setConnectionStatus("failed");
      },
      reconnectAttempts: MAX_RECONNECT_ATTEMPTS,
      reconnectInterval: attemptNumber => {
        setConnectionStatus(`reconnecting_${attemptNumber + 1}`);
        return Math.min(Math.pow(2, attemptNumber) * 1000, 5000);
      },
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
    void acquireWakeLock();
  };

  const joinAsPlayer = () => {
    const storedUser = loadUser(code);

    if (game?.quizz.public && !storedUser) return; // public quizzes are first joined from PlayerPseudo component
    if (storedUser) {
      try {
        join(storedUser);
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

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && wakeLockRef.current === null) {
        void acquireWakeLock();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const stop = () => {
    sendWsMessage({
      type: WebSocketMessageType.STOP,
    });
    clearAllGames();
  };

  const leave = () => {
    void releaseWakeLock();
    sendWsMessage({
      type: WebSocketMessageType.LEAVE,
    });
    clearAllGames();
  };

  const value = useMemo<GameContextValue>(
    () => ({
      code,
      connectionStatus,
      game,
      isAuthor,
      isGameError: isError,
      isAnswered,
      ...gameState,
      join,
      leave,
      sendWsMessage,
      stop,
    }),
    [code, game, gameState, isAuthor, isError, isAnswered, session, join, leave, sendWsMessage, stop],
  );

  useReconnectToast(connectionStatus);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
