import { Button, EllipsisWithTooltip, Stack, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CustomAvatar } from "@/components/CustomAvatar";
import { EYES_OPTIONS, MOUTH_OPTIONS } from "@/components/CustomAvatar/utils";
import { QuestionTimer } from "@/components/QuestionTimer";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { GameStep } from "@/core/enum/gameStep";
import { QuestionType } from "@/core/enum/questionType";
import { useGame } from "@/providers/GameProvider";

import { IHeaderPlayerProps } from "./types";

const TIMER_SIZE = 52;

export const HeaderPlayer: FC<IHeaderPlayerProps> = ({ onLogout }) => {
  const { t } = useTranslation();
  const { currentQuestion, currentStep, myUser, game } = useGame();
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("tablet"));
  const isCountdown = currentStep === GameStep.COUNTDOWN;
  const showTimer =
    !isLargeScreen &&
    [GameStep.ANSWER_SELECTION, GameStep.DISPLAY_RESULTS].includes(currentStep) &&
    currentQuestion &&
    currentQuestion.time > 0 &&
    currentQuestion.type !== QuestionType.PRESENTATION;

  return (
    <Stack>
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ width: "100%" }}>
        <Stack flex={1} direction="row" alignItems="center" spacing={1}>
          <FlashQuizzLogo width="2.5rem" color={isCountdown ? "white" : undefined} />
          {isLargeScreen ? (
            <Typography
              fontSize={{ tablet: "1.5rem", laptop: "1.875rem" }}
              color="brand.main"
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
            <QuestionTimer question={currentQuestion} size={TIMER_SIZE} strokeWidth={5} fontSize="1rem" />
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
      <Stack
        direction="row"
        justifyContent="flex-end"
        alignItems="center"
        gap={1}
        sx={{ display: isCountdown ? "none" : "flex" }}>
        {myUser?.avatarEyes !== undefined && myUser.avatarMouth !== undefined && myUser.color && (
          <CustomAvatar
            color={myUser.color}
            eyes={EYES_OPTIONS[myUser.avatarEyes]}
            mouth={MOUTH_OPTIONS[myUser.avatarMouth]}
            size="sm"
          />
        )}
        <Typography
          fontSize={{ mobile: "0.875rem", tablet: "1rem", laptop: "1.375rem" }}
          color={myUser?.color || "primary"}>
          {myUser?.username}
        </Typography>
      </Stack>
    </Stack>
  );
};
