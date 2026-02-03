import { Stack } from "@cgi-learning-hub/ui";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilledOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Classement } from "@/components/Classement";
import { RANK } from "@/core/enum/rank";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { showNextQuestionMessage } from "@/utils/websocketMessages/showNextQuestionMessage";

import { StyledButton } from "../Slide/style";

export const PresentationClassementSlide: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, game, maxQuestionSize, rankingList } = useGameProvider();
  const { sendMessage } = useWebSocket();

  const handleClickNext = () => {
    sendMessage(showNextQuestionMessage);
  };

  if (!rankingList) {
    return null;
  }

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack flex={1} alignSelf="center" sx={{ width: "50%", minHeight: 0 }}>
        <Classement rankingList={rankingList} />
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
