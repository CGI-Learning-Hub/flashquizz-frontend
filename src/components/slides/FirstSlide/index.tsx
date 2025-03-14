import { Box, EllipsisWithTooltip, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";
import { useEnvironment } from "@/providers/EnvironmentProvider";

import { CodeWrapper, PaperStyled, firstSlideStyle, imageLogoFirstSlide, titleStyle } from "./style";
import { FirstSlideProps } from "./types";

export const FirstSlide: FC<FirstSlideProps> = ({ title }) => {
  const { t } = useTranslation();
  const enviroment = useEnvironment();
  const isLower1250 = useMediaQuery("(max-width: 1250px)");
  return (
    <Box sx={firstSlideStyle}>
      <PaperStyled elevation={4} themeGlobal={enviroment.theme}>
        <Box sx={{ ...columnBoxStyle, justifyContent: "space-between" }}>
          <Box sx={titleStyle}>
            <Box
              component="img"
              sx={{
                ...imageLogoFirstSlide,
                width: isLower1250 ? "4rem" : "6rem",
                height: isLower1250 ? "4rem" : "6rem",
              }}
              src="/images/logo.svg"
              alt="FlashQuizz"
            />
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <Typography
                component="h2"
                fontSize={`clamp(2rem, 1.5vw + 1.5rem, 2.5rem)`}
                color={FlashquizzColor.DEFAULT}>
                {METATITLE}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ padding: "2rem", width: "60%", marginBottom: "auto" }}>
            <EllipsisWithTooltip
              typographyProps={{ fontSize: isLower1250 ? "1.5rem" : "2rem" }}
              tooltipProps={{ placement: "bottom", arrow: true }}>
              {title}
            </EllipsisWithTooltip>
          </Box>
          <CodeWrapper elevation={4} isLower1250={isLower1250}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography fontSize={isLower1250 ? "1.2rem" : "2rem"} noWrap={true} width="50%" color="secondary.main">
                {t("flashquizz.first.slide.code") + "\u00A0:"}
              </Typography>
              <Typography
                marginLeft="1rem"
                fontSize={isLower1250 ? ".5rem" : ".7rem"}
                width="50%"
                color="text.secondary">
                {t("flashquizz.first.slide.text.generate.code")}
              </Typography>
            </Box>
            <Box>
              <Typography fontSize={isLower1250 ? ".5rem" : "1rem"} color="secondary.main">
                {t("flashquizz.first.slide.url")}
              </Typography>
            </Box>
          </CodeWrapper>
          <Box
            width="40%"
            borderRadius="0.5rem"
            sx={{
              backgroundColor: theme => theme.palette.background.paper,
            }}>
            <Typography fontSize={isLower1250 ? ".5rem" : "1rem"}>{t("flashquizz.first.slide.text")}</Typography>
          </Box>
        </Box>
      </PaperStyled>
    </Box>
  );
};
