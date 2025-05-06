import { Box, Button, EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";
import QRCode from "react-qr-code";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";
import { useSlideSize } from "@/providers/SlideSizeProvider";
import { generateCodeRandom } from "@/utils/generateCodeRandom";

import { CodeWrapper, PaperStyled, TitleWrapper } from "./style";
import { IFirstSlideProps } from "./types";

export const FirstSlide: FC<IFirstSlideProps> = ({ title, isPreview = false, isPresentation = false }) => {
  const { t } = useTranslation();
  const {
    isFullWidth,
    slideMaxPadding,
    firstSlideLogoSize,
    firstSlideTitleFontSize,
    firstSlideHeaderFontSize,
    firstSlideTitleWidth,
    firstSlidePadding,
    codeWrapperWidth,
    codeWrapperHeight,
    codeWrapperPadding,
    codeWrapperMarginLeft,
    codeWrapperCodeFontSize,
    codeWrapperTextFontSize,
    codeWrapperUrlFontSize,
    firstSlideTextInfoFontSize,
    firstSlideQrCodeSize,
    firstSlideIconButtonSize,
  } = useSlideSize();

  const codeNumber = useMemo(() => generateCodeRandom(), []);

  const handleClick = () => {
    console.log("Démarrer le quizz");
  };

  const qrCodeValue = window.location.hostname;

  return (
    <Box width="100%" height="100%" position="relative">
      <PaperStyled elevation={4} isFullWidth={isFullWidth} padding={slideMaxPadding}>
        <Box sx={{ ...columnBoxStyle, justifyContent: "space-between" }}>
          <Box display="flex">
            <Stack width={firstSlideLogoSize} height={firstSlideLogoSize}>
              <FlashQuizzLogo />
            </Stack>
            <Stack display="flex" flexDirection="column" justifyContent="flex-end">
              <Typography component="h2" fontSize={firstSlideTitleFontSize} color={FlashquizzColor.DEFAULT}>
                {METATITLE}
              </Typography>
            </Stack>
          </Box>
          <TitleWrapper width={firstSlideTitleWidth} paddingLeft={firstSlidePadding}>
            <EllipsisWithTooltip
              typographyProps={{
                whiteSpace: "wrap",
                lineHeight: "1.1",
                fontSize: firstSlideHeaderFontSize,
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
          </TitleWrapper>
          <CodeWrapper
            elevation={4}
            width={codeWrapperWidth}
            height={codeWrapperHeight}
            padding={codeWrapperPadding}
            marginLeft={codeWrapperMarginLeft}>
            <Box display="flex" alignItems="center">
              <Typography fontSize={codeWrapperCodeFontSize} noWrap={true} width="50%" color="secondary.main">
                {t("flashquizz.first.slide.code") + "\u00A0:"}
              </Typography>
              {isPresentation ? (
                <Typography fontSize={codeWrapperCodeFontSize} width="50%" color="secondary.main">
                  {codeNumber}
                </Typography>
              ) : (
                <Typography marginLeft="1rem" fontSize={codeWrapperTextFontSize} width="50%" color="text.secondary">
                  {t("flashquizz.first.slide.text.generate.code")}
                </Typography>
              )}
            </Box>
            <Box display="flex" alignItems="center">
              <Typography fontSize={codeWrapperUrlFontSize} width="50%" color="secondary.main" flex={1}>
                {qrCodeValue}
              </Typography>
              {!isPreview && (
                <Box width={firstSlideQrCodeSize} height={firstSlideQrCodeSize} marginInline="1rem">
                  <QRCode style={{ height: "auto", maxWidth: "100%", width: "100%" }} value={qrCodeValue} />
                </Box>
              )}
            </Box>
          </CodeWrapper>
          {isPresentation ? (
            <Box display="flex" alignItems="center" gap="1rem" marginLeft={`${codeWrapperMarginLeft}px`}>
              <Button
                color="primary"
                onClick={handleClick}
                variant="contained"
                startIcon={
                  <PlayCircleOutlineIcon sx={{ width: firstSlideIconButtonSize, height: firstSlideIconButtonSize }} />
                }
                sx={{ fontSize: codeWrapperUrlFontSize }}>
                {t("flashquizz.game.start.quizz")}
              </Button>
              <Typography
                fontSize={
                  codeWrapperUrlFontSize
                }>{`${t("flashquizz.game.players")} : ${Math.floor(Math.random() * 30) + 1}`}</Typography>
            </Box>
          ) : (
            <Box width="50%">
              {!isPreview && (
                <Typography fontStyle="italic" fontSize={firstSlideTextInfoFontSize}>
                  {t("flashquizz.first.slide.text")}
                </Typography>
              )}
            </Box>
          )}
        </Box>
        <BackgroundSlide />
      </PaperStyled>
    </Box>
  );
};
