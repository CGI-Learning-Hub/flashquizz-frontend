import { Box, EllipsisWithTooltip, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import { LeftContent, RightContent, headerWrapperStyle, middleContentStyle } from "./style";

export const PresentationSlideHeader: FC<IPresentationSlideHeaderProps> = ({
  middleText,
  slidePadding,
  quizzTitle,
  gameMembersSize,
}) => {
  const { t } = useTranslation();
  const { headerTextFontSize, headerTitleFontSize, logoSize, middleTextFontSize } = useSlideSize();

  return (
    <Box sx={headerWrapperStyle}>
      <LeftContent hasMiddleText={!!middleText} gap={slidePadding}>
        <Box width={logoSize} height={logoSize}>
          <FlashQuizzLogo width={logoSize} height={logoSize} />
        </Box>
        <EllipsisWithTooltip slotProps={{ text: { fontSize: headerTitleFontSize } }}>{quizzTitle}</EllipsisWithTooltip>
      </LeftContent>

      {middleText && (
        <Typography sx={middleContentStyle} fontSize={middleTextFontSize} color="primary">
          {middleText}
        </Typography>
      )}

      <RightContent hasMiddleText={!!middleText}>
        <Typography fontSize={headerTextFontSize} color="text.secondary" noWrap>
          {`${t("flashquizz.game.players")} : ${gameMembersSize}`}
        </Typography>
      </RightContent>
    </Box>
  );
};
