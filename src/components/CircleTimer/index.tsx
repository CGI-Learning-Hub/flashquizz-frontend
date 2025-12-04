import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";

import { useGameProvider } from "@/providers/GameProvider";

import { Time } from "./style";
import { ICircleTimerProps } from "./types";

export const CircleTimer: FC<ICircleTimerProps> = ({
  questionId,
  defaultDuration,
  size,
  strokeWidth,
  fontSize,
  backgroundColor,
  color,
  showContent = true,
  finishedText,
  remainingTime: overrideRemaining,
}) => {
  const theme = useTheme();
  const { timeLeft } = useGameProvider();

  const shouldUseOverride = typeof overrideRemaining === "number";
  const shouldUseProvider = typeof timeLeft === "number" && timeLeft > 0;

  const initial = shouldUseOverride
    ? overrideRemaining
    : shouldUseProvider
      ? Math.min(timeLeft, defaultDuration)
      : undefined;

  const resetKey = `${questionId}-${defaultDuration}-${initial}`;

  return (
    <CountdownCircleTimer
      key={resetKey}
      isPlaying
      duration={defaultDuration}
      {...(initial !== undefined ? { initialRemainingTime: initial } : {})}
      colors={color ?? (theme.palette.primary.main as ColorFormat)}
      size={size}
      strokeWidth={strokeWidth}
      trailColor={backgroundColor ?? "#d9d9d9"}>
      {({ remainingTime }) =>
        showContent ? (
          <Box position="relative" fontSize={fontSize}>
            <Time>
              <Typography
                fontSize={remainingTime === 0 && finishedText ? "12px" : fontSize}
                color={color ?? "primary.main"}
                sx={{ whiteSpace: "nowrap" }}>
                {remainingTime === 0 && finishedText ? finishedText : remainingTime}
              </Typography>
            </Time>
          </Box>
        ) : null
      }
    </CountdownCircleTimer>
  );
};
