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
  middleTextFontSize,
  quizzTitle,
  gameMembersSize,
}) => {
  const { logoSize, headerTitleFontSize, headerTextFontSize, slideMinPadding, slideMaxPadding } = useSlideSize();

  return (
    <PaperPresentationStyled elevation={4} padding={slideMaxPadding}>
      {header && (
        <PresentationSlideHeader
          slidePadding={slideMinPadding}
          logoSize={logoSize}
          headerTitleFontSize={headerTitleFontSize}
          headerTextFontSize={headerTextFontSize}
          middleText={middleText}
          middleTextFontSize={middleTextFontSize}
          quizzTitle={quizzTitle}
          gameMembersSize={gameMembersSize}
        />
      )}
      <Box flexGrow={1} position="relative" display="flex" flexDirection="column" maxHeight={"100%"} overflow="hidden">
        {children}
      </Box>
    </PaperPresentationStyled>
  );
};
