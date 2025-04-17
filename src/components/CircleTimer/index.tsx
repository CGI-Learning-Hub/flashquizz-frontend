import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";

import { Time } from "./style";
import { CircleTimerProps } from "./types";

export const CircleTimer: FC<CircleTimerProps> = ({
  size,
  strokeWidth,
  fontSize,
  duration,
  onComplete,
  backgroundColor,
  color,
  showContent = true,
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
                  <Typography fontSize={fontSize} color={color ? color : "primary.main"}>
                    {currentTime}
                  </Typography>
                </Time>
              </Box>
            );
          }
        : () => null}
    </CountdownCircleTimer>
  );
};
