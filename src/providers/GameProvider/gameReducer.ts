import { IQuizGameState } from "@/core/enum/gameState";

import { GameAction, GameState } from "./types";

export const initialGameState: GameState = {
  myUser: null,
  gameMembersSize: 0,
  currentQuestion: null,
  currentStep: IQuizGameState.PLAYER_ACCESS,
  timeLeft: null,
  validatedAnswers: [],
  choicesResults: null,
  allAnswersSize: 0,
  allPlayersSize: 0,
  maxQuestionSize: 0,
  allResults: null,
  rankingList: null,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "JOIN":
      return {
        ...state,
        myUser: action.payload,
        currentStep: IQuizGameState.WAITING,
      };

    case "SET_MEMBERS_SIZE":
      return { ...state, gameMembersSize: action.payload };

    case "SET_CURRENT_STEP":
      if (action.payload === IQuizGameState.BEFORE_QUESTION) {
        return { ...state, currentStep: action.payload, validatedAnswers: [] };
      }
      return { ...state, currentStep: action.payload };

    case "SET_CURRENT_QUESTION":
      return { ...state, currentQuestion: action.payload };

    case "SET_TIME_LEFT":
      return { ...state, timeLeft: action.payload };

    case "SET_VALIDATED_ANSWERS":
      return { ...state, validatedAnswers: action.payload };

    case "SET_CHOICES_RESULTS":
      return { ...state, choicesResults: action.payload };

    case "SET_ALL_ANSWERS_SIZE":
      return { ...state, allAnswersSize: action.payload };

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
