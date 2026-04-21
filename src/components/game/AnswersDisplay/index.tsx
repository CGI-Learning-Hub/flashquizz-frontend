import { Stack, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { QuestionTimer } from "@/components/QuestionTimer";
import { GameStep } from "@/core/enum/gameStep";
import { QuestionType } from "@/core/enum/questionType";
import { useGame } from "@/providers/GameProvider";
import { WebSocketMessageType } from "@/providers/GameProvider/types";

import { AnswerSelector } from "../Answers";
import { DisplaySelectedChoices } from "../DisplaySelectedChoices";

export const AnswersDisplay: FC = () => {
  const { t } = useTranslation();
  const {
    wordCloudSubmitCount,
    validatedAnswers,
    currentStep,
    currentQuestion: question,
    sendWsMessage,
    isAnswered,
  } = useGame();
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));

  const choices = question?.choices ?? [];
  const [selectedChoiceIds, setSelectedChoiceIds] = useState<number[]>([]);
  const [wordCloudInput, setWordCloudInput] = useState<string>("");
  const maxWords = question?.maxWords ?? 1;
  const remainingWords = maxWords === -1 ? null : maxWords - wordCloudSubmitCount;

  useEffect(() => {
    setSelectedChoiceIds([]);
    setWordCloudInput("");
  }, [question?.id]);

  const validateSelection = (ids: number[]) => {
    sendWsMessage({
      type: WebSocketMessageType.ANSWER,
      payload: {
        choiceId: ids,
      },
    });
  };

  const handleValidateWordCloud = () => {
    sendWsMessage({
      type: WebSocketMessageType.ANSWER,
      payload: { choiceId: [], wordCloudAnswer: wordCloudInput },
    });
    setWordCloudInput("");
  };

  const handleChoiceClick = (choiceId: number) => {
    if (validatedAnswers?.length) return;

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
        {!isMobile && question.time > 0 ? (
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography fontSize={{ tablet: "1.25rem", laptop: "1.5rem" }} color="text.secondary" noWrap>
              {t("flashquizz.game.players.answer.timer")}
            </Typography>
            <QuestionTimer question={question} size={84} strokeWidth={5} fontSize="1.5rem" />
          </Stack>
        ) : null}
      </Stack>
      {(!isAnswered || question.type === QuestionType.WORD_CLOUD) && currentStep === GameStep.ANSWER_SELECTION ? (
        <AnswerSelector
          choices={choices}
          questionType={question.type}
          selectedChoiceIds={selectedChoiceIds}
          onChoiceClick={handleChoiceClick}
          handleValidate={question.type === QuestionType.WORD_CLOUD ? handleValidateWordCloud : handleValidate}
          wordCloudInputValue={wordCloudInput}
          onWordCloudInputChange={setWordCloudInput}
          isValidated={isAnswered || remainingWords === 0}
          wordCloudRemainingWords={remainingWords}
        />
      ) : (
        <DisplaySelectedChoices currentQuestion={question} />
      )}
    </Stack>
  );
};
