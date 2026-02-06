import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";
import { IChoice } from "@/types/model/IChoice.model";

import { getChoiceLetter } from "../utils";
import { IDisplaySelectedChoices } from "./types";

export const DisplaySelectedChoices: FC<IDisplaySelectedChoices> = ({ currentQuestion }) => {
  const { t } = useTranslation();
  const { choicesResults, currentStep, validatedAnswers } = useGameProvider();

  const questionType = currentQuestion?.type;
  const showResults = currentStep === IQuizGameState.DISPLAY_RESULTS && !currentQuestion?.poll;
  const choices = currentStep === IQuizGameState.DISPLAY_RESULTS ? choicesResults : currentQuestion?.choices;
  const hasAnswered = !!validatedAnswers.length;
  const selectedChoices = choices?.filter(c => validatedAnswers.includes(c.id)) ?? [];

  const formatChoiceTitle = (choice: IChoice): string => {
    if (questionType === QuestionType.BOOLEAN) {
      return choice.title;
    }
    const letter = choices ? getChoiceLetter(choices.findIndex(c => c.id === choice.id)) : "";
    return `${choice.title} ${t("flashquizz.game.players.answerLetter", { letter })}`;
  };

  const renderUniqueAnswerResult = () => {
    const isCorrect = selectedChoices[0].isCorrect;
    const ResultIcon = isCorrect ? CheckCircleOutlineIcon : CancelIcon;

    return (
      <Stack alignItems="center" spacing={2}>
        <ResultIcon sx={{ fontSize: "2.5rem" }} color={isCorrect ? "success" : "error"} />
        <Typography fontSize={{ mobile: "1.25rem", laptop: "1.5rem" }} fontStyle="italic">
          {isCorrect
            ? t("flashquizz.game.players.answer.correct.answer")
            : t("flashquizz.game.players.answer.wrong.answer")}
        </Typography>
      </Stack>
    );
  };

  if (!choices || choices.length === 0) {
    return null;
  }

  return (
    <Stack flex={1} justifyContent="center" alignItems="center" spacing={5}>
      <Box fontSize={{ mobile: "1.25rem", laptop: "1.5rem" }} textAlign="center">
        <Typography fontSize="inherit">
          {hasAnswered
            ? t("flashquizz.game.players.answer.yourAnswerCount", { count: validatedAnswers.length })
            : t("flashquizz.game.players.answer.no.answer")}
        </Typography>
        {selectedChoices.map(choice => (
          <Typography key={choice.id} fontSize="inherit" fontWeight={500}>
            {formatChoiceTitle(choice)}
            {showResults &&
              questionType === QuestionType.MULTIPLE &&
              (choice.isCorrect ? (
                <CheckCircleOutlineIcon sx={{ marginLeft: 1 }} color="success" />
              ) : (
                <CancelIcon sx={{ marginLeft: 1 }} color="error" />
              ))}
          </Typography>
        ))}
      </Box>
      {showResults && questionType !== QuestionType.MULTIPLE && hasAnswered ? renderUniqueAnswerResult() : null}
    </Stack>
  );
};
