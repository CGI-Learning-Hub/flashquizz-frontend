import { Stack, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/Star";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { ResultsGraph } from "@/components/ResultsGraph";
import { WordCloudDisplay } from "@/components/WordCloudDisplay";
import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";
import { RANK } from "@/core/enum/rank";
import { useGame } from "@/providers/GameProvider";
import { WebSocketMessageType } from "@/providers/GameProvider/types";

import { StyledButton } from "../Slide/style";

export const PresentationResultsSlide: FC = () => {
  const { t } = useTranslation();
  const { allAnswersSize, allResults, currentQuestion, game, maxQuestionSize, sendWsMessage, wordCloudAnswers } =
    useGame();

  const handleClickLeaderboard = () => {
    sendWsMessage({ type: WebSocketMessageType.START_RANKING });
  };

  const handleClickNext = () => {
    sendWsMessage({ type: WebSocketMessageType.NEXT_QUESTION });
  };

  if (!currentQuestion || !allResults) {
    return null;
  }

  const canShowRanking = currentQuestion.scoreable && !currentQuestion.poll;
  const shouldShowRankingButton =
    game?.quizz.displayRanking === RANK.EVERYTIME && currentQuestion.orderNum !== maxQuestionSize && canShowRanking;

  return (
    <Stack justifyContent="space-between" sx={{ height: "100%" }}>
      <Stack flex={1} justifyContent="center" alignItems="center" spacing="5cqw">
        {currentQuestion.type === QuestionType.WORD_CLOUD ? (
          <WordCloudDisplay
            words={Object.entries(wordCloudAnswers ?? {}).map(([text, value]) => ({ text, value }))}
            palette={currentQuestion.colorPalette ?? ColorPalette.PALETTE_1}
          />
        ) : (
          <ResultsGraph results={allResults} showCheckIcon={!currentQuestion.poll} />
        )}
        <Typography fontSize="1.5cqw" color="text.secondary">
          {t("flashquizz.game.answerCount", { count: allAnswersSize })}
        </Typography>
      </Stack>
      <Stack alignItems="flex-end">
        {shouldShowRankingButton ? (
          <StyledButton variant="contained" color="primary" startIcon={<StarIcon />} onClick={handleClickLeaderboard}>
            {t("flashquizz.game.leaderboard")}
          </StyledButton>
        ) : (
          <StyledButton variant="contained" color="primary" onClick={handleClickNext}>
            {t("flashquizz.game.next")}
          </StyledButton>
        )}
      </Stack>
    </Stack>
  );
};
