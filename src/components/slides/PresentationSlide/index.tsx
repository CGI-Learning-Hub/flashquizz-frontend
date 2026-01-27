import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { PresentationSlideHeader } from "@/components/headers/PresentationSlideHeader";
import { IPresentationSlideProps } from "@/components/slides/PresentationSlide/types";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import { PaperPresentationStyled } from "./style";

export const PresentationSlide: FC<IPresentationSlideProps> = ({
  children,
  header = true,
  middleText,
  quizzTitle,
  gameMembersSize,
}) => {
  const { slideMinPadding, slideMaxPadding } = useSlideSize();

  return (
    <PaperPresentationStyled elevation={4} padding={slideMaxPadding}>
      {header && (
        <PresentationSlideHeader
          slidePadding={slideMinPadding}
          middleText={middleText}
          quizzTitle={quizzTitle}
          gameMembersSize={gameMembersSize}
        />
      )}
      <Box sx={{ flex: 1, minHeight: 0, overflow: "hidden" }}>{children}</Box>
    </PaperPresentationStyled>
  );
};
