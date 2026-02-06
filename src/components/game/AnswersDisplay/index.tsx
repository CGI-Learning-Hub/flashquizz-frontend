import { Stack, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { FC, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { submitChoiceMessage } from "@/utils/websocketMessages/submitChoiceMessage";

import { AnswerSelector } from "../Answers";
import { DisplaySelectedChoices } from "../DisplaySelectedChoices";

export const AnswersDisplay: FC = () => {
  const { t } = useTranslation();
  const { validatedAnswers, timeLeft, currentStep, choicesResults, currentQuestion: question } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));

  const choices = question?.choices ?? [];
  const [selectedChoiceIds, setSelectedChoiceIds] = useState<number[]>([]);

  useEffect(() => {
    setSelectedChoiceIds([]);
  }, [question?.id]);

  const timerOverride = useMemo<number | undefined>(() => {
    if (currentStep === IQuizGameState.DISPLAY_RESULTS) return 0;
    if (timeLeft !== null && timeLeft >= 0) return timeLeft;
    return undefined;
  }, [currentStep, timeLeft]);

  const validateSelection = (ids: number[]) => {
    sendMessage(JSON.stringify(submitChoiceMessage(ids)));
  };

  const handleChoiceClick = (choiceId: number) => {
    if (validatedAnswers.length) return;

    if (question?.type === QuestionType.MULTIPLE) {
      setSelectedChoiceIds(prev =>
        prev.includes(choiceId) ? prev.filter(id => id !== choiceId) : [...prev, choiceId],
      );
    } else {
      setSelectedChoiceIds([choiceId]);
      validateSelection([choiceId]);
    }
  };

  const handleValidate = () => {
    validateSelection(selectedChoiceIds);
  };

  if (!question) return null;

  return (
    <Stack flex={1} sx={{ marginTop: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
        <Typography fontSize={{ mobile: "1.25rem", tablet: "2rem", laptop: "2.5rem" }} sx={{ wordBreak: "keep-all" }}>
          {question.questionText}
        </Typography>
        {!isMobile && question.time !== -1 ? (
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography fontSize={{ tablet: "1.25rem", laptop: "1.5rem" }} color="text.secondary" noWrap>
              {t("flashquizz.game.players.answer.timer")}
            </Typography>
            <CircleTimer
              questionId={question.id}
              size={84}
              strokeWidth={5}
              fontSize="1.5rem"
              defaultDuration={question.time}
              finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              remainingTime={timerOverride}
            />
          </Stack>
        ) : null}
      </Stack>
      {validatedAnswers.length === 0 && currentStep === IQuizGameState.ANSWER_SELECTION ? (
        <AnswerSelector
          choices={choices}
          questionType={question.type}
          selectedChoiceIds={selectedChoiceIds}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={!!validatedAnswers.length}
        />
      ) : (
        <DisplaySelectedChoices currentQuestion={question} />
      )}
    </Stack>
  );
};
