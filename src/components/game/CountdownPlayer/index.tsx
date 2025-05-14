import { Box, Typography } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC } from "react";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";

import { containerCountDownPageStyle, containerStyle, countStyle, flashQuizzLogoStyle, titleQuizStyle } from "./style";
import { ICountDownViewProps } from "./types";

export const CountdownPlayer: FC<ICountDownViewProps> = ({ isMobile, count }) => {
  return (
    <Box sx={containerCountDownPageStyle}>
      <Box display="flex" justifyContent={isMobile ? "flex-start" : "space-between"}>
        <Box sx={flashQuizzLogoStyle}>
          <FlashQuizzLogo color="white" width="auto" />
        </Box>
        {!isMobile && (
          <Typography sx={titleQuizStyle} color="common.white">
            {"Quiz de culture générale"} {/* TODO ADD title quiz*/}
          </Typography>
        )}
      </Box>
      <Box sx={containerStyle}>
        <AnimatePresence mode="wait">
          <motion.div
            key={count}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.2,
            }}>
            <Typography sx={countStyle}>{count}</Typography>
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
};
