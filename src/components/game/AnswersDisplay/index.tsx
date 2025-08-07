import { Box, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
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
  const { validatedAnswers, timeLeft, currentStep, choicesResults } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const [questionType] = useState<QuestionType>(question?.type ?? QuestionType.MULTIPLE);
  const [choices] = useState<IChoice[]>(question?.choices ?? []);
  const [selectedChoices, setSelectedChoices] = useState<IChoice[]>([]);
  const isMobile = useMediaQuery("(max-width: 576px)");

  const handleChoiceClick = (choiceId: number) => {
    if (validatedAnswers.length) return;
    const clickedChoice = choices.find(choice => choice.id === choiceId);
    if (!clickedChoice) return;
    if (questionType === QuestionType.MULTIPLE) {
      const isAlreadySelected = selectedChoices.some(choice => choice.id === choiceId);

      const newSelections = isAlreadySelected
        ? selectedChoices.filter(choise => choise.id !== choiceId)
        : [...selectedChoices, clickedChoice];

      setSelectedChoices(newSelections);
    } else {
      setSelectedChoices([clickedChoice]);
    }
  };

  const hasResults = Array.isArray(choicesResults) && choicesResults.length > 0;
  const displayChoices = hasResults ? choicesResults : choices;
  const displayTimerFinished = hasResults ? timeLeft === 0 : false;

  useEffect(() => {
    if (
      (questionType === QuestionType.UNIQUE || questionType === QuestionType.BOOLEAN) &&
      timeLeft === 0 &&
      validatedAnswers.length === 0
    ) {
      handleValidate();
    }
  }, [questionType, timeLeft]);

  const handleValidate = () => {
    sendMessage(JSON.stringify(submitChoiceMessage(selectedChoices.map(choice => choice.id))));
  };

  if (!question) {
    return null;
  }

  return (
    <HeaderPlayer handleLogout={logout} isMobile={isMobile} timer={question.time}>
      <Box sx={containerAnswerDisplayStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={titleQuestionAnswerStyle}>{question.questionText}</Typography>
          {!isMobile && (
            <Box display="flex" alignItems="center" gap="1rem">
              <Typography fontSize="clamp(.7rem, 1.1vw, 2rem)" color="text.secondary">
                {t("flashquizz.game.players.answer.timer")}
              </Typography>
              <CircleTimer
                size={70}
                strokeWidth={4}
                fontSize={18}
                defaultDuration={question.time}
                color={theme.palette.primary.main as ColorFormat}
                finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              />
            </Box>
          )}
        </Box>
      </Box>
      {validatedAnswers.length === 0 && currentStep === IQuizGameState.ANSWER_SELECTION ? (
        <AnswerSelector
          choices={choices}
          questionType={questionType}
          selectedChoices={selectedChoices}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={!!validatedAnswers.length}
        />
      ) : (
        <DisplaySelectedChoices
          isTimerFinished={displayTimerFinished}
          isValidated={!!validatedAnswers.length}
          selectedChoices={validatedAnswers}
          questionType={questionType}
          choices={displayChoices}
        />
      )}
    </HeaderPlayer>
  );
};
