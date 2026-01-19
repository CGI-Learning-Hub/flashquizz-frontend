import { Box, Button, EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import QRCode from "react-qr-code";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";
import { useSlideSize } from "@/providers/SlideSizeProvider";
import { generateCodeRandom } from "@/utils/generateCodeRandom";

import { CodeWrapper, PaperStyled, ScaledButtonContainer, TitleWrapper } from "./style";
import { IFirstSlideProps } from "./types";

export const FirstSlide: FC<IFirstSlideProps> = ({
  title,
  code = generateCodeRandom(),
  isPreview = false,
  isPresentation = false,
  gameMembersSize = 0,
  handleClick = () => {},
}) => {
  const { t } = useTranslation();
  const {
    scale,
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
    codeWrapperCodeFontSize,
    codeWrapperTextFontSize,
    codeWrapperUrlFontSize,
    firstSlideTextInfoFontSize,
    firstSlideQrCodeSize,
    isReady,
  } = useSlideSize();

  const qrCodeValue = `${window.location.hostname}/game/${code}`;

  if (!isReady) {
    return null;
  }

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
          <TitleWrapper width={firstSlideTitleWidth} marginLeft={firstSlidePadding}>
            <EllipsisWithTooltip
              slotProps={{
                text: {
                  whiteSpace: "wrap",
                  lineHeight: "1.1",
                  fontSize: firstSlideHeaderFontSize,
                  display: "-webkit-box",
                  sx: {
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  },
                },
                tooltip: {
                  placement: "bottom",
                  arrow: true,
                },
              }}>
              {title}
            </EllipsisWithTooltip>
          </TitleWrapper>
          <CodeWrapper
            elevation={4}
            width={codeWrapperWidth}
            height={codeWrapperHeight}
            padding={codeWrapperPadding}
            marginLeft={firstSlidePadding}>
            <Box display="flex" alignItems="center">
              <Typography fontSize={codeWrapperCodeFontSize} noWrap={true} width="50%" color="secondary.main">
                {t("flashquizz.first.slide.code") + ":"}
              </Typography>
              {isPresentation ? (
                <Typography fontSize={codeWrapperCodeFontSize} width="50%" color="secondary.main">
                  {code}
                </Typography>
              ) : (
                <Typography marginLeft="1rem" fontSize={codeWrapperTextFontSize} width="50%" color="text.secondary">
                  {t("flashquizz.first.slide.text.generate.code")}
                </Typography>
              )}
            </Box>
            <Box display="flex" alignItems="center">
              <Typography fontSize={codeWrapperUrlFontSize} width="50%" color="secondary.main" flex={1}>
                {window.location.hostname}
              </Typography>
              {!isPreview && (
                <Box width={firstSlideQrCodeSize} height={firstSlideQrCodeSize} marginInline="1rem">
                  <QRCode style={{ height: "auto", maxWidth: "100%", width: "100%" }} value={qrCodeValue} />
                </Box>
              )}
            </Box>
          </CodeWrapper>
          {isPresentation ? (
            <>
              <Box display="flex" alignItems="center" marginLeft={`${firstSlidePadding}px`} position="relative">
                <ScaledButtonContainer scale={scale}>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<PlayCircleOutlineIcon />}
                    onClick={handleClick}>
                    {t("flashquizz.game.start.quizz")}
                  </Button>
                  <Typography
                    marginLeft="1rem"
                    noWrap>{`${t("flashquizz.game.players")} : ${gameMembersSize}`}</Typography>
                </ScaledButtonContainer>
              </Box>
              <Box />
            </>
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
