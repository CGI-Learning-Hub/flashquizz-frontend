import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";

import { useGameProvider } from "@/providers/GameProvider";

import { Time } from "./style";
import { ICircleTimerProps } from "./types";

export const CircleTimer: FC<ICircleTimerProps> = ({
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

  const initial =
    typeof overrideRemaining === "number"
      ? overrideRemaining
      : typeof timeLeft === "number"
        ? timeLeft
        : defaultDuration;

  return (
    <CountdownCircleTimer
      key={initial}
      isPlaying={true}
      duration={defaultDuration}
      initialRemainingTime={initial}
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
