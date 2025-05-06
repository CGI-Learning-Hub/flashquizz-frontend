import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";

import { LeftContent, RightContent, headerWrapperStyle, middleContentStyle, titleWrapperStyle } from "./style";

export const PresentationSlideHeader: FC<IPresentationSlideHeaderProps> = ({
  logoSize,
  headerTitleFontSize,
  headerTextFontSize,
  middleText,
  middleTextFontSize = 18,
  slidePadding,
}) => {
  const { t } = useTranslation();
  // const { members } = useGameProvider(); // TODO a implementer quand la game sera mise en place

  return (
    <Box sx={headerWrapperStyle}>
      <LeftContent hasMiddleText={!!middleText} gap={slidePadding}>
        <Box width={logoSize} height={logoSize}>
          <FlashQuizzLogo width={logoSize} height={logoSize} />
        </Box>
        <Box sx={titleWrapperStyle}>
          {/* TODO a implementer quand la game sera mise en place */}
          <Typography fontSize={headerTitleFontSize} noWrap>
            {"Quizz de culture générale"}
          </Typography>
        </Box>
      </LeftContent>

      {middleText && (
        <Typography sx={middleContentStyle} fontSize={middleTextFontSize} color="primary">
          {middleText}
        </Typography>
      )}

      <RightContent hasMiddleText={!!middleText}>
        <Typography fontSize={headerTextFontSize} color="text.secondary" noWrap>
          {`${t("flashquizz.game.players")} : ${Math.floor(Math.random() * 30) + 1}`}
        </Typography>
      </RightContent>
    </Box>
  );
};
