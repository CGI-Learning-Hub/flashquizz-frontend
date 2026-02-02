import { Box, Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { PresentationSlideHeader } from "@/components/headers/PresentationSlideHeader";
import { IPresentationSlideProps } from "@/components/slides/PresentationSlide/types";

export const PresentationSlide: FC<IPresentationSlideProps> = ({
  children,
  header = true,
  middleText,
  quizzTitle,
  gameMembersSize,
}) => {
  return (
    <Paper
      elevation={4}
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "2.3cqw 2.7cqw",
        boxSizing: "border-box",
        width: "100%",
        height: "100%",
      }}>
      {header ? (
        <PresentationSlideHeader middleText={middleText} quizzTitle={quizzTitle} gameMembersSize={gameMembersSize} />
      ) : null}
      <Box sx={{ flex: 1, minHeight: 0 }}>{children}</Box>
    </Paper>
  );
};
