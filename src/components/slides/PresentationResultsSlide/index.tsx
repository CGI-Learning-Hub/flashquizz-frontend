import { Stack, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/Star";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { ResultsGraph } from "@/components/ResultsGraph";
import { RANK } from "@/core/enum/rank";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { showNextQuestionMessage } from "@/utils/websocketMessages/showNextQuestionMessage";
import { showRankingMessage } from "@/utils/websocketMessages/showRankingMessage";

import { StyledButton } from "../Slide/style";

export const PresentationResultsSlide: FC = () => {
  const { t } = useTranslation();
  const { allAnswersSize, allResults, currentQuestion, game, maxQuestionSize } = useGameProvider();
  const { sendMessage } = useWebSocket();

  const handleClickLeaderboard = () => {
    sendMessage(showRankingMessage);
  };

  const handleClickNext = () => {
    sendMessage(showNextQuestionMessage);
  };

  if (!currentQuestion || !allResults) {
    return null;
  }

  const canShowRanking = currentQuestion.scoreable && !currentQuestion.poll;
  const shouldShowRankingButton =
    game?.quizz.displayRanking === RANK.EVERYTIME && currentQuestion.orderNum !== maxQuestionSize && canShowRanking;

  return (
    <Stack justifyContent="space-between" sx={{ height: "100%" }}>
      <Stack flex={1} justifyContent="center" alignItems="center" spacing="2.8cqw">
        <ResultsGraph results={allResults} showCheckIcon={!currentQuestion.poll} />
        <Typography fontSize="1.4cqw" color="text.secondary">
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
