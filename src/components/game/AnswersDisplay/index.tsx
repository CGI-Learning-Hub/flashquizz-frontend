import { Box, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/Choice.model";

import { AnswerSelector } from "../Answers";
import { DisplaySelectedChoices } from "../DisplaySelectedChoices";
import { containerAnswerDisplayStyle, titleQuestionAnswerStyle } from "./style";
import { IAnswersDisplayProps } from "./types";

export const AnswersDisplay: FC<IAnswersDisplayProps> = ({ question, logout, titleQuiz, onTimerFinished }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [questionType] = useState<QuestionType>(question.type);
  const [choices] = useState<IChoice[]>(question.choices);
  const [selectedChoices, setSelectedChoices] = useState<IChoice[]>([]);
  const [isValidated, setIsValidated] = useState<boolean>(false);
  const [isTimerFinished, setIsTimerFinished] = useState<boolean>(false);
  const isMobile = useMediaQuery("(max-width: 576px)");
  const [countdown, setCountdown] = useState(3);
  const [showDisplaySelectedChoices, setShowDisplaySelctedChoices] = useState<boolean>(false);

  useEffect(() => {
    if (countdown > 0 && isValidated) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    } else if (countdown === 0 && isValidated) {
      setShowDisplaySelctedChoices(true);
      const timer = setTimeout(() => {}, 3000);
      return () => {
        clearTimeout(timer);
      };
    }
  }, [countdown, isValidated]);

  useEffect(() => {
    if (isTimerFinished) {
      setShowDisplaySelctedChoices(true);
      const timer = setTimeout(() => {
        onTimerFinished();
      }, 3000); // Utilisation du temps configurable

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isTimerFinished, onTimerFinished]);

  const handleChoiceClick = (choiceId: number) => {
    if (isValidated) return;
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
      setIsValidated(true);
    }
  };

  const handleValidate = () => {
    setIsValidated(true);
  };

  const handleTimerFinish = () => {
    setIsTimerFinished(true);
  };

  return (
    <HeaderPlayer handleLogout={logout} titleQuiz={titleQuiz} isMobile={isMobile} timer={question.time}>
      <Box sx={containerAnswerDisplayStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={titleQuestionAnswerStyle}>{"Qui a découvert l'Amérique ?"}</Typography>
          {/*TODO add question.questionText*/}
          {!isMobile && (
            <Box display="flex" alignItems="center" gap="1rem">
              <Typography fontSize="clamp(.7rem, 1.1vw, 2rem)" color="text.secondary">
                {t("flashquizz.game.players.answer.timer")}
              </Typography>
              <CircleTimer
                size={70}
                strokeWidth={4}
                fontSize={18}
                duration={question.time} //TODO remplacer par question.time
                onComplete={handleTimerFinish}
                color={theme.palette.primary.main as ColorFormat}
                finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              />
            </Box>
          )}
        </Box>
      </Box>
      {!isTimerFinished && !showDisplaySelectedChoices ? (
        <AnswerSelector
          choices={choices}
          questionType={questionType}
          selectedChoices={selectedChoices}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={isValidated}
        />
      ) : (
        <DisplaySelectedChoices
          isTimerFinished={isTimerFinished}
          isValidated={isValidated}
          selectedChoices={selectedChoices}
          questionType={questionType}
          choices={choices}
        />
      )}
    </HeaderPlayer>
  );
};
