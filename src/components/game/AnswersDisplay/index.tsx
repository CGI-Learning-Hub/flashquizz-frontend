import { Box, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useMemo, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { IChoice } from "@/types/model/IChoice.model";
import { submitChoiceMessage } from "@/utils/websocketMessages/submitChoiceMessage";

import { AnswerSelector } from "../Answers";
import { DisplaySelectedChoices } from "../DisplaySelectedChoices";
import { containerAnswerDisplayStyle, titleQuestionAnswerStyle } from "./style";
import { IAnswersDisplayProps } from "./types";

export const AnswersDisplay: FC<IAnswersDisplayProps> = ({ question, logout }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { validatedAnswers, timeLeft, currentStep, choicesResults, currentQuestion } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const [selectedChoices, setSelectedChoices] = useState<IChoice[]>([]);
  const isMobile = useMediaQuery("(max-width: 576px)");
  const [choices, setChoices] = useState<IChoice[]>(question?.choices ?? []);

  const questionType = question?.type ?? QuestionType.MULTIPLE;

  useEffect(() => {
    setSelectedChoices([]);
    setChoices(question?.choices ?? []);
  }, [question?.id]);

  const canShowResults = currentStep === IQuizGameState.DISPLAY_RESULTS;
  const resultsMatchCurrent =
    Array.isArray(choicesResults) &&
    choicesResults.length > 0 &&
    choicesResults.every(r => choices.some(c => c.id === r.id));

  const hasResults = canShowResults && resultsMatchCurrent;

  const displayChoices = useMemo(() => (hasResults ? choicesResults : choices), [hasResults, choicesResults, choices]);

  const displayTimerFinished = currentStep === IQuizGameState.DISPLAY_RESULTS || timeLeft === 0;

  const timerOverride = useMemo<number | undefined>(() => {
    if (currentStep === IQuizGameState.DISPLAY_RESULTS && hasResults) return 0;
    if (timeLeft !== null && timeLeft >= 0) return timeLeft;
    return undefined;
  }, [currentStep, hasResults, timeLeft]);

  const handleValidate = (choicesToSends: IChoice[] = selectedChoices) => {
    sendMessage(JSON.stringify(submitChoiceMessage(choicesToSends.map(c => c.id))));
  };

  const handleChoiceClick = (choiceId: number) => {
    if (validatedAnswers.length) return;
    const clicked = choices.find(c => c.id === choiceId);
    if (!clicked) return;

    if (questionType === QuestionType.MULTIPLE) {
      setSelectedChoices(prevList =>
        prevList.some(c => c.id === choiceId) ? prevList.filter(c => c.id !== choiceId) : [...prevList, clicked],
      );
    } else {
      setSelectedChoices([clicked]);
      handleValidate([clicked]);
    }
  };

  if (!question) return null;

  return (
    <HeaderPlayer
      questionId={question.id}
      handleLogout={logout as () => Promise<void>}
      isMobile={isMobile}
      timer={question.time}
      timerOverride={timerOverride}>
      <Box sx={containerAnswerDisplayStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={titleQuestionAnswerStyle}>{question.questionText}</Typography>
          {!isMobile && question.time !== -1 && (
            <Box display="flex" alignItems="center" gap="1rem">
              <Typography whiteSpace="nowrap" ml=".5rem" fontSize="clamp(.7rem, 1.1vw, 2rem)" color="text.secondary">
                {t("flashquizz.game.players.answer.timer")}
              </Typography>
              <CircleTimer
                questionId={question.id}
                size={70}
                strokeWidth={4}
                fontSize={18}
                defaultDuration={question.time}
                color={theme.palette.primary.main as ColorFormat}
                finishedText={t("flashquizz.game.players.answer.countdown.finished")}
                remainingTime={timerOverride}
              />
            </Box>
          )}
        </Box>
      </Box>

      {validatedAnswers.length === 0 && currentStep === IQuizGameState.ANSWER_SELECTION ? (
        <AnswerSelector
          isMobile={isMobile}
          key={question.id}
          choices={choices}
          questionType={questionType}
          selectedChoices={selectedChoices}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={!!validatedAnswers.length}
        />
      ) : (
        <DisplaySelectedChoices
          key={`r-${question.id}`}
          isTimerFinished={displayTimerFinished}
          isValidated={!!validatedAnswers.length}
          selectedChoices={validatedAnswers}
          questionType={questionType}
          choices={displayChoices}
          currentQuestion={currentQuestion}
        />
      )}
    </HeaderPlayer>
  );
};
