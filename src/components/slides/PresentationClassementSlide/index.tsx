import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilledOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Classement } from "@/components/Classement";
import { ScaledButtonContainer } from "@/components/slides/PresentationResultsSlide/style";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { useSlideSize } from "@/providers/SlideSizeProvider";

export const PresentationClassementSlide: FC = () => {
  const { t } = useTranslation();
  const {
    textFontSize,
    middleTextFontSize,
    slideMinPadding,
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
  } = useSlideSize();

  return (
    <PresentationSlide
      header={true}
      middleText={t("flashquizz.slide.presentation.classement.title")}
      middleTextFontSize={middleTextFontSize}>
      <Typography
        fontSize={textFontSize * 0.8}
        position="absolute"
        top={slideMinPadding}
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
