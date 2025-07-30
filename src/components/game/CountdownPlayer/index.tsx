import { Box, Typography } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useEffect, useRef, useState } from "react";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { useGameProvider } from "@/providers/GameProvider";

import { containerCountDownPageStyle, containerStyle, countStyle, flashQuizzLogoStyle, titleQuizStyle } from "./style";
import { ICountdownPlayerProps } from "./types";

export const CountdownPlayer: FC<ICountdownPlayerProps> = ({ isMobile, initialCount = 3, onComplete = () => {} }) => {
  const { game } = useGameProvider();
  const [count, setCount] = useState<number>(initialCount);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(current => {
        if (current <= 1) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          onComplete();
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onComplete]);

  return (
    <Box sx={containerCountDownPageStyle}>
      <Box display="flex" justifyContent={isMobile ? "flex-start" : "space-between"}>
        <Box sx={flashQuizzLogoStyle}>
          <FlashQuizzLogo color="white" width="auto" />
        </Box>
        {!isMobile && (
          <Typography sx={titleQuizStyle} color="common.white">
            {game?.quizz.title}
          </Typography>
        )}
      </Box>
      <Box sx={containerStyle}>
        <AnimatePresence mode="wait">
          {count > 0 && (
            <motion.div
              key={count}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}>
              <Typography sx={countStyle}>{count}</Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Box>
  );
};
