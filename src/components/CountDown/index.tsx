import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";

import { containerStyle, countStyle } from "./style";
import { ICountDownProps } from "./types";

export const CountDown: FC<ICountDownProps> = ({ onComplete }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    } else {
      onComplete();
    }
  }, [count, onComplete]);
  return (
    <Box sx={containerStyle}>
      <Typography sx={countStyle}>{count}</Typography>
    </Box>
  );
};
