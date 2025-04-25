import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilledOutlined";
import { FC, useRef } from "react";
import { useTranslation } from "react-i18next";

import { Classement } from "@/components/Classement";
import { ScaledButtonContainer } from "@/components/slides/PresentationResultsSlide/style";
import { PresentationSlide } from "@/components/slides/PresentationSlide";

import { useTransformedSizes } from "./useTransformedSizes";

export const PresentationClassementSlide: FC = () => {
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const {
    textFontSize,
    titleFontSize,
    slidePadding,
    scale,
    podiumTextFontSize,
    podiumHeight,
    podiumIconSize,
    podiumNumberFontSize,
    podiumPadding,
    podiumGap,
    listItemTextFontSize,
    listItemIconSize,
    listItemPadding,
    listItemBorderRadius,
    podiumBorderLeftSize,
    listItemGap,
  } = useTransformedSizes(parentSlideRef);

  return (
    <PresentationSlide
      ref={parentSlideRef}
      header={true}
      middleText={t("flashquizz.slide.presentation.classement.title")}
      middleTextFontSize={titleFontSize}>
      <Typography
        fontSize={textFontSize * 0.8}
        position="absolute"
        top={slidePadding}
        left="0"
        textAlign="center"
        color="text.secondary">
        {t("flashquizz.game.questions.count", { questionsCount: 1, maxQuestions: 5 }) /* TODO à changer */}
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "center", height: "100%", maxHeight: "100%" }}>
        <Classement
          podiumTextFontSize={podiumTextFontSize}
          podiumHeight={podiumHeight}
          podiumIconSize={podiumIconSize}
          podiumNumberFontSize={podiumNumberFontSize}
          podiumPadding={podiumPadding}
          podiumGap={podiumGap}
          listItemTextFontSize={listItemTextFontSize}
          listItemIconSize={listItemIconSize}
          listItemPadding={listItemPadding}
          podiumBorderLeftSize={podiumBorderLeftSize}
          listItemBorderRadius={listItemBorderRadius}
          listItemGap={listItemGap}
        />
      </Box>
      <ScaledButtonContainer scale={scale}>
        <Button variant="contained" color="primary" startIcon={<PlayCircleFilledIcon />}>
          {t("flashquizz.game.next.question")}
        </Button>
      </ScaledButtonContainer>
    </PresentationSlide>
  );
};
