import { Box, EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/const";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";

import { CodeWrapper, PaperStyled, Test } from "./style";
import { FirstSlideProps } from "./types";
import { useTransformedSizes } from "./useTransformedSizes";

export const FirstSlide: FC<FirstSlideProps> = ({ title, isPreview = false }) => {
  const { t } = useTranslation();
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const [isFullWidth, setIsFullWidth] = useState<boolean>(true);
  const {
    slidePadding,
    logoSize,
    flashQuizzFontSize,
    quizzFontSize,
    quizzWidth,
    quizzPadding,
    codeWrapperWidth,
    codeWrapperHeight,
    codeWrapperPadding,
    codeWrapperMarginLeft,
    codeWrapperCodeFontSize,
    codeWrapperTextFontSize,
    codeWrapperUrlFontSize,
    textInfoFontSize,
  } = useTransformedSizes(parentSlideRef, setIsFullWidth, isPreview);

  return (
    <Box width="100%" height="100%" ref={parentSlideRef} position="relative">
      <PaperStyled elevation={4} isFullWidth={isFullWidth} padding={slidePadding}>
        <Box sx={{ ...columnBoxStyle, justifyContent: "space-between" }}>
          <Box display="flex">
            <Stack width={logoSize} height={logoSize}>
              <FlashQuizzLogo />
            </Stack>
            <Stack display="flex" flexDirection="column" justifyContent="flex-end">
              <Typography component="h2" fontSize={flashQuizzFontSize} color={FlashquizzColor.DEFAULT}>
                {METATITLE}
              </Typography>
            </Stack>
          </Box>
          <Test width={quizzWidth} paddingLeft={quizzPadding}>
            <EllipsisWithTooltip
              typographyProps={{
                whiteSpace: "wrap",
                lineHeight: "1.1",
                fontSize: quizzFontSize,
                display: "-webkit-box",
                sx: {
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                },
              }}
              tooltipProps={{ placement: "bottom", arrow: true }}>
              {title}
            </EllipsisWithTooltip>
          </Test>
          <CodeWrapper
            elevation={4}
            width={codeWrapperWidth}
            height={codeWrapperHeight}
            padding={codeWrapperPadding}
            marginLeft={codeWrapperMarginLeft}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography fontSize={codeWrapperCodeFontSize} noWrap={true} width="50%" color="secondary.main">
                {t("flashquizz.first.slide.code") + "\u00A0:"}
              </Typography>
              <Typography marginLeft="1rem" fontSize={codeWrapperTextFontSize} width="50%" color="text.secondary">
                {t("flashquizz.first.slide.text.generate.code")}
              </Typography>
            </Box>
            <Box>
              <Typography fontSize={codeWrapperUrlFontSize} color="secondary.main">
                {t("flashquizz.first.slide.url")}
              </Typography>
            </Box>
          </CodeWrapper>
          <Box width="50%">
            {!isPreview && (
              <Typography fontStyle="italic" fontSize={textInfoFontSize}>
                {t("flashquizz.first.slide.text")}
              </Typography>
            )}
          </Box>
        </Box>
        <BackgroundSlide />
      </PaperStyled>
    </Box>
  );
};
