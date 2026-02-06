import { Button, EllipsisWithTooltip, Stack, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { IQuizGameState } from "@/core/enum/gameState";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";

import { IHeaderPlayerProps } from "./types";

export const HeaderPlayer: FC<IHeaderPlayerProps> = ({ timerOverride, onLogout }) => {
  const { t } = useTranslation();
  const { currentQuestion, currentStep, myUser, game } = useGameProvider();
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("tablet"));
  const isCountdown = currentStep === IQuizGameState.COUNTDOWN;

  return (
    <Stack>
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ width: "100%" }}>
        <Stack flex={1} direction="row" alignItems="center" spacing={1}>
          <FlashQuizzLogo width="2.5rem" color={isCountdown ? "white" : undefined} />
          {isLargeScreen && !isCountdown ? (
            <Typography
              component="h1"
              fontFamily="Comfortaa"
              fontSize={{ tablet: "1.5rem", laptop: "1.875rem" }}
              color={FlashquizzColor.DEFAULT}>
              {METATITLE}
            </Typography>
          ) : null}
        </Stack>
        <Stack flex={3} alignItems="center" sx={{ minWidth: 0, maxWidth: "50%" }}>
          {isLargeScreen ? (
            <EllipsisWithTooltip
              slotProps={{
                text: {
                  fontSize: { mobile: "1rem", tablet: "1.5rem", laptop: "1.875rem" },
                  color: isCountdown ? "common.white" : "text.secondary",
                },
                tooltip: {
                  placement: "bottom",
                  arrow: true,
                },
              }}>
              {game?.quizz.title}
            </EllipsisWithTooltip>
          ) : null}
          {!isLargeScreen && currentQuestion?.time ? (
            <CircleTimer
              questionId={currentQuestion.id}
              size={52}
              strokeWidth={5}
              fontSize="1rem"
              defaultDuration={currentQuestion.time}
              finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              remainingTime={timerOverride}
            />
          ) : null}
        </Stack>
        <Stack flex={1} direction="row" justifyContent="flex-end">
          <Button variant="text" color="primary" startIcon={<LogoutIcon />} onClick={onLogout}>
            {t("flashquizz.game.players.log.out")}
          </Button>
        </Stack>
      </Stack>
      <Stack direction="row" justifyContent="flex-end">
        <Typography
          component="h3"
          fontSize={{ mobile: "0.875rem", tablet: "1rem", laptop: "1.375rem" }}
          color={myUser?.color || "primary"}>
          {myUser?.username}
        </Typography>
      </Stack>
    </Stack>
  );
};
