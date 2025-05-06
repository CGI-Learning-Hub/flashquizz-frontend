import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";

import { containerCountDownPageStyle, containerStyle, countStyle, flashQuizzLogoStyle, titleQuizStyle } from "./style";
import { ICountDownViewProps } from "./types";

export const CountdownPlayer: FC<ICountDownViewProps> = ({ isMobile, count }) => {
  return (
    <>
      <Box sx={containerCountDownPageStyle}>
        <Box display="flex" justifyContent="space-between">
          <Stack sx={flashQuizzLogoStyle} order={isMobile ? 0 : 1}>
            <FlashQuizzLogo color="common.white" />
          </Stack>
          {!isMobile && (
            <Typography sx={titleQuizStyle} color="common.white">
              {"Quiz de culture générale"} {/* TODO ADD title quiz*/}
            </Typography>
          )}
        </Box>
        <Box sx={containerStyle}>
          <Typography sx={countStyle}>{count}</Typography>
        </Box>
      </Box>
    </>
  );
};
