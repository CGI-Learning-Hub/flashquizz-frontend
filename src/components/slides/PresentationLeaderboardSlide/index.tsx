import { Stack } from "@cgi-learning-hub/ui";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilledOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Leaderboard } from "@/components/Leaderboard";
import { RANK } from "@/core/enum/rank";
import { useGame } from "@/providers/GameProvider";
import { WebSocketMessageType } from "@/providers/GameProvider/types";

import { StyledButton } from "../Slide/style";

export const PresentationLeaderboardSlide: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, game, maxQuestionSize, rankingList, sendWsMessage } = useGame();

  const handleClickNext = () => {
    sendWsMessage({
      type: WebSocketMessageType.NEXT_QUESTION,
    });
  };

  if (!rankingList) {
    return null;
  }

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack flex={1} alignSelf="center" sx={{ width: "50%", minHeight: 0 }}>
        <Leaderboard rankings={rankingList} />
      </Stack>
      {game?.quizz.displayRanking === RANK.EVERYTIME && currentQuestion?.orderNum !== maxQuestionSize && (
        <Stack alignItems="flex-end">
          <StyledButton
            variant="contained"
            color="primary"
            startIcon={<PlayCircleFilledIcon />}
            onClick={handleClickNext}>
            {t("flashquizz.game.next.question")}
          </StyledButton>
        </Stack>
      )}
    </Stack>
  );
};
