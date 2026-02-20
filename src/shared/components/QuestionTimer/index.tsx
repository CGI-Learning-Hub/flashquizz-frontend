import { Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { GameStep } from "@/shared/enums/gameStep";
import { useGame } from "@/shared/providers/GameProvider";

import { contentStyle } from "./style";
import { QuestionTimerProps } from "./types";

export const QuestionTimer: FC<QuestionTimerProps> = ({ question, fontSize, color, ...otherProps }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { currentStep, timeLeft } = useGame();

  const shouldUseProvider = typeof timeLeft === "number" && timeLeft > 0;
  const initialRemainingTime =
    currentStep === GameStep.DISPLAY_RESULTS ? 0 : shouldUseProvider ? Math.min(timeLeft, question.time) : undefined;
  const resetKey = `${question.id}-${question.time}-${initialRemainingTime}`;

  if (!question.time || question.time <= 0) {
    return null;
  }

  return (
    <CountdownCircleTimer
      duration={question.time}
      colors={(color ?? theme.palette.primary.main) as ColorFormat}
      isPlaying
      key={resetKey}
      initialRemainingTime={initialRemainingTime}
      {...otherProps}>
      {({ remainingTime }) => (
        <Stack justifyContent="center" alignItems="center" sx={contentStyle}>
          <Typography
            fontSize={remainingTime > 0 ? fontSize : "1rem"}
            color={color ?? "primary.main"}
            sx={{ whiteSpace: "nowrap" }}>
            {remainingTime > 0 ? remainingTime : t("flashquizz.game.players.answer.countdown.finished")}
          </Typography>
        </Stack>
      )}
    </CountdownCircleTimer>
  );
};
