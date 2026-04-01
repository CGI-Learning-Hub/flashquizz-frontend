import { GameAction, WebSocketMessageType, WebSocketResponse } from "./types";

export const parseWebSocketMessage = (data: string): WebSocketResponse | null => {
  try {
    return JSON.parse(data) as WebSocketResponse;
  } catch {
    console.error("Failed to parse WebSocket message");
    return null;
  }
};

export const mapWebSocketToAction = (message: WebSocketResponse): GameAction | null => {
  switch (message.type) {
    case WebSocketMessageType.JOIN:
      return {
        type: "JOIN",
        payload: {
          id: message.payload.id,
          username: message.payload.username,
          color: message.payload.color,
          ...(message.payload.avatarEyes !== undefined && { avatarEyes: message.payload.avatarEyes }),
          ...(message.payload.avatarMouth !== undefined && { avatarMouth: message.payload.avatarMouth }),
        },
      };
    case WebSocketMessageType.MEMBERS_SIZE:
      return { type: "SET_MEMBERS_SIZE", payload: message.payload.members };
    case WebSocketMessageType.STATUS:
      return {
        type: "SET_CURRENT_STEP",
        payload: message.payload.status,
        wordCloudSubmitCount: message.payload.userWordCloudCount,
      };
    case WebSocketMessageType.CURRENT_QUESTION:
      return { type: "SET_CURRENT_QUESTION", payload: message.payload.question ?? null };
    case WebSocketMessageType.TIME_LEFT:
      return { type: "SET_TIME_LEFT", payload: message.payload.time };
    case WebSocketMessageType.ANSWER: {
      const payload = message.payload;
      return {
        type: "SET_VALIDATED_ANSWERS",
        payload: "choiceId" in payload ? payload.choiceId : [],
        wordCloudAnswer: "wordCloudAnswer" in payload ? payload.wordCloudAnswer : null,
      };
    }
    case WebSocketMessageType.CHOICES_RESULTS:
      return { type: "SET_CHOICES_RESULTS", payload: message.payload.choices };
    case WebSocketMessageType.ALL_ANSWERS:
      return {
        type: "SET_ALL_ANSWERS_SIZE",
        payload: message.payload.allAnswersSize,
        wordCloudAnswers: message.payload.wordCloudAnswers ?? null,
      };
    case WebSocketMessageType.ALL_PLAYERS:
      return { type: "SET_ALL_PLAYERS_SIZE", payload: message.payload.allPlayersSize };
    case WebSocketMessageType.MAX_QUESTION:
      return { type: "SET_MAX_QUESTION_SIZE", payload: message.payload.maxQuestion };
    case WebSocketMessageType.ALL_RESULTS:
      return { type: "SET_ALL_RESULTS", payload: message.payload };
    case WebSocketMessageType.ALL_RANKS:
      return { type: "SET_RANKING_LIST", payload: message.payload };
    case WebSocketMessageType.LEAVE:
      return { type: "RESET_USER" };
    default:
      return null;
  }
};
