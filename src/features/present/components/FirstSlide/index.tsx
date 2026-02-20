import { Stack, Typography } from "@cgi-learning-hub/ui";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { StyledButton } from "@/features/present/components/Slide/style";
import { CodeCard } from "@/shared/components/CodeCard";
import { BackgroundSlide } from "@/shared/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/shared/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/shared/consts";
import { useGame } from "@/shared/providers/GameProvider";
import { WebSocketMessageType } from "@/shared/providers/GameProvider/types";

export const FirstSlide: FC = () => {
  const { t } = useTranslation();
  const { game, gameMembersSize, sendWsMessage } = useGame();

  const handleClickStart = () => {
    sendWsMessage({
      type: WebSocketMessageType.START_QUIZ,
    });
  };

  return (
    <Stack sx={{ width: "55%", height: "100%" }}>
      <Stack direction="row" alignItems="flex-end" spacing="1.2cqw">
        <FlashQuizzLogo width="7cqw" />
        <Typography fontSize="2.4cqw" color="brand.main">
          {METATITLE}
        </Typography>
      </Stack>
      <Stack flex={1} justifyContent="space-evenly" sx={{ margin: "0 3.4cqw" }}>
        <Typography
          component="h1"
          fontSize="2.8cqw"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: 1.3,
          }}>
          {game?.quizz.title}
        </Typography>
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
