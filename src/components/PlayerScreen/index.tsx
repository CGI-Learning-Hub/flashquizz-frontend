import { Stack } from "@cgi-learning-hub/ui";
import { FC, ReactNode } from "react";

import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";

import { AnswersDisplay } from "../game/AnswersDisplay";
import { CountdownPlayer } from "../game/CountdownPlayer";
import { FinishedMessage } from "../game/FinishedMessage";
import { SingleQuestionDisplay } from "../game/SingleQuestionDisplay";
import { WaitingMessage } from "../game/WaitingMessage";
import { HeaderPlayer } from "../headers/HeaderPlayer";
import { PlayerScreenProps } from "./types";

export const PlayerScreen: FC<PlayerScreenProps> = ({ onLogoutConfirmed, onLogoutRequest }) => {
  const { currentStep, currentQuestion, maxQuestionSize } = useGameProvider();
  const isPresentationQuestion = currentQuestion?.type === QuestionType.PRESENTATION;
  const isLastQuestion = currentQuestion?.orderNum === maxQuestionSize;
  const isQuizOver =
    (currentStep === IQuizGameState.DISPLAY_RANKING && isLastQuestion) || currentStep === IQuizGameState.QUIZ_ENDED;

  const renderCurrentStep = (): ReactNode => {
    if (currentStep === IQuizGameState.COUNTDOWN) {
      return <CountdownPlayer />;
    }
    if (currentStep === IQuizGameState.QUESTION_DISPLAY && !isPresentationQuestion) {
      return <SingleQuestionDisplay />;
    }
    if (
      [IQuizGameState.ANSWER_SELECTION, IQuizGameState.DISPLAY_RESULTS].includes(currentStep) &&
      !isPresentationQuestion
    ) {
      return <AnswersDisplay />;
    }
    if (isQuizOver) {
      return <FinishedMessage />;
    }
    return <WaitingMessage />;
  };

  if (currentStep === IQuizGameState.STOPPED) {
    return null;
  }

  return (
    <Stack
      sx={{
        width: "100%",
        height: "100%",
        padding: { mobile: "1rem 1.75rem", tablet: "2rem 3.3rem", laptop: "3rem 5rem" },
        bgcolor: currentStep === IQuizGameState.COUNTDOWN ? "primary.main" : undefined,
        transition: "background-color 0.3s ease",
      }}>
      <HeaderPlayer onLogout={isQuizOver ? onLogoutConfirmed : onLogoutRequest} />
      {renderCurrentStep()}
    </Stack>
  );
};
