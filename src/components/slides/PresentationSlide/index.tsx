import { Box } from "@cgi-learning-hub/ui";
import { forwardRef } from "react";

import { PresentationSlideHeader } from "@/components/headers/PresentationSlideHeader";
import { PresentationSlideProps } from "@/components/slides/PresentationSlide/types";
import { useTransformedSizes } from "@/components/slides/PresentationSlide/useTransformedSizes";

import { PaperPresentationStyled } from "./style";

export const PresentationSlide = forwardRef<HTMLDivElement, PresentationSlideProps>(({ children }, ref) => {
  const { logoSize, headerTitleFontSize, headerTextFontSize } = useTransformedSizes(ref);

  return (
    <PaperPresentationStyled elevation={4} ref={ref}>
      <PresentationSlideHeader
        logoSize={logoSize}
        headerTitleFontSize={headerTitleFontSize}
        headerTextFontSize={headerTextFontSize}
      />
      <Box flexGrow={1} position="relative">
        {children}
      </Box>
    </PaperPresentationStyled>
  );
});

PresentationSlide.displayName = "PresentationSlide";
