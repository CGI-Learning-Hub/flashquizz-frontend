import { Box } from "@cgi-learning-hub/ui";
import { forwardRef } from "react";

import { PresentationSlideHeader } from "@/components/headers/PresentationSlideHeader";
import { IPresentationSlideProps } from "@/components/slides/PresentationSlide/types";
import { useTransformedSizes } from "@/components/slides/PresentationSlide/useTransformedSizes";

import { PaperPresentationStyled } from "./style";

export const PresentationSlide = forwardRef<HTMLDivElement, IPresentationSlideProps>(
  ({ children, header = true, middleText, middleTextFontSize }, ref) => {
    const { logoSize, headerTitleFontSize, headerTextFontSize, slidePadding } = useTransformedSizes(ref);

    return (
      <PaperPresentationStyled elevation={4} ref={ref} padding={slidePadding * 3}>
        {header && (
          <PresentationSlideHeader
            slidePadding={slidePadding}
            logoSize={logoSize}
            headerTitleFontSize={headerTitleFontSize}
            headerTextFontSize={headerTextFontSize}
            middleText={middleText}
            middleTextFontSize={middleTextFontSize}
          />
        )}
        <Box
          flexGrow={1}
          position="relative"
          display="flex"
          flexDirection="column"
          maxHeight={"100%"}
          overflow="hidden">
          {children}
        </Box>
      </PaperPresentationStyled>
    );
  },
);

PresentationSlide.displayName = "PresentationSlide";
