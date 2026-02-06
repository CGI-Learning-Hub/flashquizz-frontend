import { EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CodeCard } from "@/components/CodeCard";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { startQuizzMessage } from "@/utils/websocketMessages/startQuizzMessage";

import { StyledButton } from "../Slide/style";

export const FirstSlide: FC = () => {
  const { t } = useTranslation();
  const { game, gameMembersSize } = useGameProvider();
  const { sendMessage } = useWebSocket();

  const handleClickStart = () => {
    sendMessage(startQuizzMessage);
  };

  return (
    <Stack sx={{ width: "55%", height: "100%" }}>
      <Stack direction="row" alignItems="flex-end" spacing="1.2cqw">
        <FlashQuizzLogo width="7cqw" />
        <Typography component="h2" fontSize="2.4cqw" color={FlashquizzColor.DEFAULT}>
          {METATITLE}
        </Typography>
      </Stack>
      <Stack flex={1} justifyContent="space-evenly" sx={{ margin: "0 3.4cqw" }}>
        <EllipsisWithTooltip
          slotProps={{
            text: {
              whiteSpace: "wrap",
              lineHeight: "1.1",
              fontSize: "2.8cqw",
              display: "-webkit-box",
              sx: {
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
              },
            },
            tooltip: {
              placement: "bottom",
              arrow: true,
            },
          }}>
          {game?.quizz.title}
        </EllipsisWithTooltip>
        <CodeCard isPreview={false} isPresentation code={game?.code} />
        <Stack direction="row" alignItems="center" spacing="1.7cqw">
          <StyledButton
            variant="contained"
            color="primary"
            startIcon={<PlayCircleOutlineIcon />}
            onClick={handleClickStart}>
            {t("flashquizz.game.start.quizz")}
          </StyledButton>
          <Typography fontSize="1.4cqw" noWrap>
            {t("flashquizz.game.playerCount", { count: gameMembersSize })}
          </Typography>
        </Stack>
      </Stack>
      <BackgroundSlide style={{ borderRadius: "0 4px 4px 0" }} />
    </Stack>
  );
};
