import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/StarOutlined";
import { FC, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useTransformedSizes } from "@/components/slides/PresentationEndSlide/useTransformedSizes";
import { PresentationSlide } from "@/components/slides/PresentationSlide";

import { ScaledButtonContainer } from "./style";

export const PresentationEndSlide: FC = () => {
  const { t } = useTranslation();
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const { textFontSize, scale, subTextFontSize, slideGap } = useTransformedSizes(parentSlideRef);

  return (
    <PresentationSlide ref={parentSlideRef}>
      <Box display="flex" flexDirection="column" justifyContent="space-evenly" alignItems="center" height="100%">
        <Box />
        <Box display="flex" flexDirection="column" alignItems="center" width="100%" gap={`${slideGap}px`}>
          <Typography fontSize={textFontSize} color="text.primary">
            {t("flashquizz.slide.presentation.finished")}
          </Typography>
          <ScaledButtonContainer scale={scale}>
            <Button color="primary" startIcon={<StarIcon />} variant="contained">
              {t("flashquizz.slide.presentation.final.ranking")}
            </Button>
          </ScaledButtonContainer>
        </Box>
        <Typography fontSize={subTextFontSize} color="text.primary">
          {t("flashquizz.slide.presentation.end.stop.presentation")}
        </Typography>
      </Box>
    </PresentationSlide>
  );
};
