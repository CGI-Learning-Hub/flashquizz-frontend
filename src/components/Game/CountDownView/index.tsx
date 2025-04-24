import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { CountDown } from "@/components/CountDown";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";

import { FlashQuizzLogoStyle, containerCountDownPageStyle, titleQuizStyle } from "./style";
import { ICountDownViewProps } from "./types";

export const CountDownView: FC<ICountDownViewProps> = ({ isMobile, handleCompleteCountdown }) => {
  return (
    <>
      <Box sx={containerCountDownPageStyle}>
        <Box display="flex" justifyContent="space-between">
          <Stack sx={FlashQuizzLogoStyle} order={isMobile ? 0 : 1}>
            <FlashQuizzLogo color="white" />
          </Stack>
          {!isMobile && (
            <Typography sx={titleQuizStyle} color="common.white">
              {"Quiz de culture générale"} {/* TODO ADD title quiz*/}
            </Typography>
          )}
        </Box>
        <CountDown onComplete={handleCompleteCountdown} />
      </Box>
    </>
  );
};
