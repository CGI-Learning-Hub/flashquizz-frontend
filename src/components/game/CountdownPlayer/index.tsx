import { Stack, Typography } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useEffect, useRef, useState } from "react";

import { ICountdownPlayerProps } from "./types";

export const CountdownPlayer: FC<ICountdownPlayerProps> = ({ onComplete }) => {
  const [count, setCount] = useState<number>(3);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(current => {
        if (current <= 1) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          onComplete?.();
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
    <Stack justifyContent="center" alignItems="center" flexGrow={1} sx={{ width: "100%" }}>
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.div
            key={count}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}>
            <Typography fontSize={{ mobile: "9.375rem", tablet: "11rem", laptop: "12.5rem" }} color="common.white">
              {count}
            </Typography>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Stack>
  );
};
