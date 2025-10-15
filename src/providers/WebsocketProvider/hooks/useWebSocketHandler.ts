/* eslint-disable max-depth */
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { useGameProvider } from "@/providers/GameProvider";
import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketAllAnswerResponse } from "@/types/websocket/responses/IWebsocketAllAnswerResponse";
import { IWebsocketAllPlayerResponse } from "@/types/websocket/responses/IWebsocketAllPlayerResponse";
import { IWebsocketAllResultsResponse } from "@/types/websocket/responses/IWebsocketAllResultsResponse";
import { IWebsocketAnswerResponse } from "@/types/websocket/responses/IWebsocketAnswerResponse";
import { IWebsocketChoiceResultsResponse } from "@/types/websocket/responses/IWebsocketChoiceResultsResponse";
import { IWebsocketCurrentQuestionResponse } from "@/types/websocket/responses/IWebsocketCurrentQuestionResponse";
import { IWebsocketMaxQuestionResponse } from "@/types/websocket/responses/IWebsocketMaxQuestionResponse";
import { IWebsocketMembersSizeResponse } from "@/types/websocket/responses/IWebsocketMembersSizeResponse";
import { IWebsocketRankingResponse } from "@/types/websocket/responses/IWebsocketRankingResponse";
import { IAllWebsocketResponses, IWebsocketJoinResponse } from "@/types/websocket/responses/IWebsocketResponse";
import { IWebsocketStatusResponse } from "@/types/websocket/responses/IWebsocketStatusResponse";
import { IWebsocketTimeLeftResponse } from "@/types/websocket/responses/IWebsocketTimeLeftResponse";

export function useWebSocketHandler(lastMessage: MessageEvent<string> | null) {
  const {
    currentStep,
    setCurrentStep,
    setMyUser,
    setGameMembersSize,
    isAuthor,
    setCurrentQuestion,
    setTimeLeft,
    setValidatedAnswers,
    setChoicesResults,
    setAllAnswersSize,
    setAllPlayersSize,
    setAllResults,
    setMaxQuestionSize,
    setRankingList,
  } = useGameProvider();
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    try {
      if (lastMessage) {
        const message: IAllWebsocketResponses = JSON.parse(lastMessage.data) as IAllWebsocketResponses;

        console.log("message", message);

        if (!isAuthor && currentStep === IQuizGameState.PLAYER_ACCESS && message.type !== IWebsocketResponseType.JOIN) {
          return;
        }

        switch (message.type) {
          case IWebsocketResponseType.JOIN: {
            const joinMessage = message as IWebsocketJoinResponse;

            setMyUser({
              id: joinMessage.payload.id,
              username: joinMessage.payload.username,
              isAuthor: isAuthor,
              ...(joinMessage.payload.color ? { color: joinMessage.payload.color } : {}),
            });
            localStorage.setItem(`user:${params.code}`, JSON.stringify(joinMessage.payload));
            if (!joinMessage.payload.externalId) {
              setCurrentStep(IQuizGameState.WAITING);
            }
            break;
          }
          case IWebsocketResponseType.MEMBERS_SIZE: {
            const membersMessage = message as IWebsocketMembersSizeResponse;
            setGameMembersSize(membersMessage.payload.members);
            break;
          }
          case IWebsocketResponseType.STATUS: {
            const statusMessage = message as IWebsocketStatusResponse;
            setCurrentStep(statusMessage.payload.status);
            if (statusMessage.payload.status === IQuizGameState.BEFORE_QUESTION) {
              setValidatedAnswers([]);
            } else if (statusMessage.payload.status === IQuizGameState.STOPPED) {
              router.push(isAuthor ? "/quiz" : "/");
            }
            break;
          }
          case IWebsocketResponseType.CURRENT_QUESTION: {
            const currentQuestionMessage = message as IWebsocketCurrentQuestionResponse;
            setCurrentQuestion({
              ...currentQuestionMessage.payload.question,
              begin: currentQuestionMessage.payload.question.begin
                ? new Date(currentQuestionMessage.payload.question.begin)
                : null,
            });
            break;
          }
          case IWebsocketResponseType.TIME_LEFT: {
            const timeLeftMessage = message as IWebsocketTimeLeftResponse;
            setTimeLeft(timeLeftMessage.payload.time);
            break;
          }
          case IWebsocketResponseType.ANSWER: {
            const answerMessage = message as IWebsocketAnswerResponse;
            if (answerMessage.payload.choiceId.length > 0) {
              setValidatedAnswers(answerMessage.payload.choiceId);
            }
            break;
          }
          case IWebsocketResponseType.CHOICES_RESULTS: {
            const choicesResultsMessage = message as IWebsocketChoiceResultsResponse;
            if (choicesResultsMessage.payload.choices.length > 0) {
              setChoicesResults(choicesResultsMessage.payload.choices);
            }
            break;
          }
          case IWebsocketResponseType.ALL_ANSWERS: {
            const allAnswersMessage = message as IWebsocketAllAnswerResponse;
            setAllAnswersSize(allAnswersMessage.payload.allAnswersSize);
            break;
          }
          case IWebsocketResponseType.ALL_PLAYERS: {
            const allPlayersMessage = message as IWebsocketAllPlayerResponse;
            if (allPlayersMessage.payload.allPlayersSize > 0) {
              setAllPlayersSize(allPlayersMessage.payload.allPlayersSize);
            }
            break;
          }
          case IWebsocketResponseType.MAX_QUESTION: {
            const maxQuestionMessage = message as IWebsocketMaxQuestionResponse;
            setMaxQuestionSize(maxQuestionMessage.payload.maxQuestion);
            break;
          }
          case IWebsocketResponseType.ALL_RESULTS: {
            const allResultsMessage = message as IWebsocketAllResultsResponse;
            setAllResults(allResultsMessage.payload);
            break;
          }
          case IWebsocketResponseType.ALL_RANKS: {
            const rankingMessage = message as IWebsocketRankingResponse;
            setRankingList(rankingMessage.payload);
            break;
          }
          case IWebsocketResponseType.LEAVE: {
            localStorage.removeItem(`user:${params.code}`);
            router.replace("/");
            break;
          }
        }
      }
    } catch (err) {
      console.error("WebSocket parse error", err);
    }
  }, [lastMessage]);
}
