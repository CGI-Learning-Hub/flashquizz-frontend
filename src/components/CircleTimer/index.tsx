import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";

import { Time } from "./style";
import { ICircleTimerProps } from "./types";

export const CircleTimer: FC<ICircleTimerProps> = ({
  size,
  strokeWidth,
  fontSize,
  duration,
  onComplete,
  backgroundColor,
  color,
  showContent = true,
  finishedText,
}) => {
  const theme = useTheme();
  const [prevTime, setPrevTime] = useState(duration + 1);
  const [currentTime, setCurrentTime] = useState(duration);
  const [changeTime, setChangeTime] = useState(false);

  return (
    <CountdownCircleTimer
      isPlaying
      duration={duration}
      colors={color ? color : (theme.palette.primary.main as ColorFormat)}
      onComplete={onComplete}
      size={size}
      strokeWidth={strokeWidth}
      trailColor={backgroundColor ? backgroundColor : "#d9d9d9"}>
      {showContent
        ? ({ remainingTime }) => {
            /* eslint-disable react-hooks/rules-of-hooks */
            useEffect(() => {
              if (remainingTime !== currentTime) {
                setChangeTime(true);
                setTimeout(() => {
                  setChangeTime(false);
                }, 200);
                setCurrentTime(remainingTime);
                setPrevTime(remainingTime + 1);
              }
            }, [remainingTime]);
            /* eslint-enable react-hooks/rules-of-hooks */

            return (
              <Box position="relative" fontSize={fontSize}>
                <Time key={prevTime} up={!changeTime}>
                  <Typography fontSize={fontSize} color={color ? color : "primary.main"}>
                    {prevTime}
                  </Typography>
                </Time>
                <Time key={currentTime} down={changeTime}>
                  <Typography
                    fontSize={finishedText && currentTime === 0 ? "12px" : fontSize}
                    color={color ? color : "primary.main"}
                    sx={{ whiteSpace: "nowrap" }}>
                    {currentTime === 0 && finishedText ? finishedText : currentTime}
                  </Typography>
                </Time>
              </Box>
            );
          }
        : () => null}
    </CountdownCircleTimer>
  );
};
