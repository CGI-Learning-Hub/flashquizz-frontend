import { Button, EllipsisWithTooltip, Stack, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";

import { IHeaderPlayerProps } from "./types";

const TIMER_SIZE = 52;

export const HeaderPlayer: FC<IHeaderPlayerProps> = ({ onLogout }) => {
  const { t } = useTranslation();
  const { currentQuestion, currentStep, myUser, game } = useGameProvider();
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("tablet"));
  const isCountdown = currentStep === IQuizGameState.COUNTDOWN;
  const showTimer =
    !isLargeScreen &&
    currentQuestion?.time &&
    [IQuizGameState.ANSWER_SELECTION, IQuizGameState.DISPLAY_RESULTS].includes(currentStep) &&
    currentQuestion.type !== QuestionType.PRESENTATION;

  return (
    <Stack>
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ width: "100%" }}>
        <Stack flex={1} direction="row" alignItems="center" spacing={1}>
          <FlashQuizzLogo width="2.5rem" color={isCountdown ? "white" : undefined} />
          {isLargeScreen ? (
            <Typography
              component="h1"
              fontFamily="Comfortaa"
              fontSize={{ tablet: "1.5rem", laptop: "1.875rem" }}
              color={FlashquizzColor.DEFAULT}
              sx={{ display: isCountdown ? "none" : "block" }}>
              {METATITLE}
            </Typography>
          ) : null}
        </Stack>
        <Stack flex={3} alignItems="center" sx={{ minWidth: 0, maxWidth: "50%", minHeight: TIMER_SIZE }}>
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
          {showTimer ? (
            <CircleTimer
              questionId={currentQuestion.id}
              size={TIMER_SIZE}
              strokeWidth={5}
              fontSize="1rem"
              defaultDuration={currentQuestion.time}
              finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              remainingTime={currentStep === IQuizGameState.DISPLAY_RESULTS ? 0 : undefined}
            />
          ) : null}
        </Stack>
        <Stack flex={1} direction="row" justifyContent="flex-end">
          <Button
            variant="text"
            color="primary"
            startIcon={<LogoutIcon />}
            onClick={onLogout}
            sx={{ display: isCountdown ? "none" : "flex" }}>
            {t("flashquizz.game.players.log.out")}
          </Button>
        </Stack>
      </Stack>
      <Stack direction="row" justifyContent="flex-end" sx={{ display: isCountdown ? "none" : "flex" }}>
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
