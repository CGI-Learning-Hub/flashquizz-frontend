import { ReactNode } from "react";

import { GameStep } from "@/core/enum/gameStep";
import { IChoice } from "@/types/model/IChoice.model";
import { IChoiceCount } from "@/types/model/IChoiceCount";
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IRank } from "@/types/model/IRank.model";
import { IUserGame } from "@/types/model/IUserGame.model";

export interface GameProviderProps {
  children: ReactNode;
  code: string;
}

export type ConnectionStatus = "connected" | `reconnecting_${number}` | "failed";

export interface GameState {
  currentQuestion: IQuestion | null;
  currentStep: GameStep;
  gameMembersSize: number;
  myUser: IUserGame | null;
  timeLeft: number | null;
  validatedAnswers: number[] | null;
  choicesResults: IChoice[] | null;
  allAnswersSize: number;
  allPlayersSize: number;
  allResults: IChoiceCount[] | null;
  maxQuestionSize: number;
  rankingList: IRank[] | null;
  countableQuestionIndex: number;
  wordCloudAnswers: Record<string, number> | null;
  wordCloudSubmitCount: number;
}

export type GameAction =
  | {
      type: "JOIN";
      payload: {
        id: number;
        username: string;
        color?: string;
        avatarEyes?: number;
        avatarMouth?: number;
      };
    }
  | { type: "SET_MEMBERS_SIZE"; payload: number }
  | { type: "SET_CURRENT_STEP"; payload: GameStep; wordCloudSubmitCount?: number }
  | { type: "SET_CURRENT_QUESTION"; payload: IQuestion | null }
  | { type: "SET_TIME_LEFT"; payload: number }
  | { type: "SET_VALIDATED_ANSWERS"; payload: number[]; wordCloudAnswer?: string | null }
  | { type: "SET_CHOICES_RESULTS"; payload: IChoice[] }
  | { type: "SET_ALL_ANSWERS_SIZE"; payload: number; wordCloudAnswers?: Record<string, number> | null }
  | { type: "SET_ALL_PLAYERS_SIZE"; payload: number }
  | { type: "SET_MAX_QUESTION_SIZE"; payload: number }
  | { type: "SET_ALL_RESULTS"; payload: IChoiceCount[] }
  | { type: "SET_RANKING_LIST"; payload: IRank[] }
  | { type: "RESET_USER" };

export type GameContextValue = {
  code: string;
  connectionStatus: ConnectionStatus;
  game: IGame | undefined;
  isAuthor: boolean;
  isGameError: boolean;
  isAnswered: boolean;
  join: (payload: JoinMessagePayload) => void;
  leave: () => void;
  sendWsMessage: (message: WebSocketClientMessage) => void;
  stop: () => void;
} & GameState;

export enum WebSocketMessageType {
  JOIN = "JOIN",
  LEAVE = "LEAVE",
  START_QUIZ = "START_QUIZ",
  MEMBERS_SIZE = "MEMBERS_SIZE",
  CURRENT_QUESTION = "CURRENT_QUESTION",
  STATUS = "STATUS",
  TIME_LEFT = "TIME_LEFT",
  ANSWER = "ANSWER",
  CHOICES_RESULTS = "CHOICES_RESULTS",
  ALL_ANSWERS = "ALL_ANSWERS",
  ALL_PLAYERS = "ALL_PLAYERS",
  ALL_RESULTS = "ALL_RESULTS",
  ALL_RANKS = "ALL_RANKS",
  MAX_QUESTION = "MAX_QUESTION",
  START_RESULTS = "START_RESULTS",
  START_RANKING = "START_RANKING",
  NEXT_QUESTION = "NEXT_QUESTION",
  STOP = "STOP",
}

export interface JoinResponsePayload {
  id: number;
  username: string;
  color?: string;
  externalId?: string;
  avatarEyes?: number;
  avatarMouth?: number;
}

interface MembersSizePayload {
  members: number;
}

interface StatusPayload {
  status: GameStep;
  userWordCloudCount?: number;
}

interface CurrentQuestionPayload {
  question?: IQuestion;
}

interface TimeLeftPayload {
  time: number;
}

interface ChoicesResultsPayload {
  choices: IChoice[];
}

interface AllAnswersPayload {
  allAnswersSize: number;
  wordCloudAnswers?: Record<string, number>;
}

interface AllPlayersPayload {
  allPlayersSize: number;
}

interface MaxQuestionPayload {
  maxQuestion: number;
}

export type WebSocketResponse =
  | { type: WebSocketMessageType.JOIN; payload: JoinResponsePayload }
  | { type: WebSocketMessageType.LEAVE }
  | { type: WebSocketMessageType.MEMBERS_SIZE; payload: MembersSizePayload }
  | { type: WebSocketMessageType.STATUS; payload: StatusPayload }
  | { type: WebSocketMessageType.CURRENT_QUESTION; payload: CurrentQuestionPayload }
  | { type: WebSocketMessageType.TIME_LEFT; payload: TimeLeftPayload }
  | { type: WebSocketMessageType.ANSWER; payload: AnswerMessagePayload }
  | { type: WebSocketMessageType.CHOICES_RESULTS; payload: ChoicesResultsPayload }
  | { type: WebSocketMessageType.ALL_ANSWERS; payload: AllAnswersPayload }
  | { type: WebSocketMessageType.ALL_PLAYERS; payload: AllPlayersPayload }
  | { type: WebSocketMessageType.MAX_QUESTION; payload: MaxQuestionPayload }
  | { type: WebSocketMessageType.ALL_RESULTS; payload: IChoiceCount[] }
  | { type: WebSocketMessageType.ALL_RANKS; payload: IRank[] };

export interface JoinMessagePayload {
  username: string;
  color?: string;
  externalId?: string;
  id?: number;
  avatarEyes?: number;
  avatarMouth?: number;
}

export type AnswerMessagePayload =
  | {
      choiceId: number[];
    }
  | {
      wordCloudAnswer: string;
    };

export type WebSocketClientMessage =
  | { type: WebSocketMessageType.JOIN; payload: JoinMessagePayload }
  | { type: WebSocketMessageType.LEAVE }
  | { type: WebSocketMessageType.START_QUIZ }
  | { type: WebSocketMessageType.NEXT_QUESTION }
  | { type: WebSocketMessageType.STOP }
  | { type: WebSocketMessageType.START_RESULTS }
  | { type: WebSocketMessageType.START_RANKING }
  | { type: WebSocketMessageType.ANSWER; payload: AnswerMessagePayload };
