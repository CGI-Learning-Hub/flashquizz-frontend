import { GameStep } from "@/core/enum/gameStep";

import { GameAction, GameState } from "./types";

export const initialGameState: GameState = {
  myUser: null,
  gameMembersSize: 0,
  currentQuestion: null,
  currentStep: GameStep.PLAYER_ACCESS,
  timeLeft: null,
  validatedAnswers: [],
  choicesResults: null,
  allAnswersSize: 0,
  allPlayersSize: 0,
  maxQuestionSize: 0,
  allResults: null,
  rankingList: null,
  countableQuestionIndex: -1,
  wordCloudAnswers: null,
  wordCloudSubmitCount: 0,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "JOIN":
      return {
        ...state,
        myUser: action.payload,
        currentStep: GameStep.WAITING,
      };

    case "SET_MEMBERS_SIZE":
      return { ...state, gameMembersSize: action.payload };

    case "SET_CURRENT_STEP":
      if (action.payload === GameStep.BEFORE_QUESTION) {
        return {
          ...state,
          currentStep: action.payload,
          validatedAnswers: [],
          wordCloudAnswers: null,
          wordCloudSubmitCount: 0,
        };
      }
      return {
        ...state,
        currentStep: action.payload,
        wordCloudSubmitCount:
          action.wordCloudSubmitCount !== undefined ? action.wordCloudSubmitCount : state.wordCloudSubmitCount,
      };

    case "SET_CURRENT_QUESTION":
      return {
        ...state,
        currentQuestion: action.payload,
        countableQuestionIndex: action.payload?.scoreable
          ? state.countableQuestionIndex + 1
          : state.countableQuestionIndex,
      };

    case "SET_TIME_LEFT":
      return { ...state, timeLeft: action.payload };

    case "SET_VALIDATED_ANSWERS":
      return {
        ...state,
        validatedAnswers: action.payload,
        wordCloudSubmitCount: action.wordCloudAnswer ? state.wordCloudSubmitCount + 1 : state.wordCloudSubmitCount,
      };

    case "SET_CHOICES_RESULTS":
      return { ...state, choicesResults: action.payload };

    case "SET_ALL_ANSWERS_SIZE":
      return {
        ...state,
        allAnswersSize: action.payload,
        wordCloudAnswers: action.wordCloudAnswers ?? null,
      };

    case "SET_ALL_PLAYERS_SIZE":
      return { ...state, allPlayersSize: action.payload };

    case "SET_MAX_QUESTION_SIZE":
      return { ...state, maxQuestionSize: action.payload };

    case "SET_ALL_RESULTS":
      return { ...state, allResults: action.payload };

    case "SET_RANKING_LIST":
      return { ...state, rankingList: action.payload };

    case "RESET_USER":
      return { ...state, myUser: null };

    default:
      return state;
  }
}
