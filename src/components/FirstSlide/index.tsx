import { Box, Card, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";
import { useEnvironment } from "@/providers/EnvironmentProvider";

import { PaperStyled, cardStyle, imageLogoFirstSlide, titleStyle } from "./style";

export const FirstSlide: FC = () => {
  const { t } = useTranslation();
  const enviroment = useEnvironment();
  return (
    <PaperStyled elevation={6} themeGlobal={enviroment.theme}>
      <Box sx={columnBoxStyle}>
        <Box sx={titleStyle}>
          <Box component="img" sx={imageLogoFirstSlide} src="/images/logo.svg" alt="FlashQuizz" />
          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <Typography component="h2" fontSize="3vw" color={FlashquizzColor.DEFAULT}>
              {METATITLE}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ padding: "3rem", width: "60%" }}>
          <Typography variant="h1" fontSize="3vw">
            {"  Mon Premier Quizz hcqdfqfq kkzer ekrrhrh"}
          </Typography>
        </Box>
        <Card sx={cardStyle}>
          <Box sx={{ display: "flex", paddingTop: "2rem", alignItems: "center" }}>
            <Typography variant="h1" fontSize="3vw" noWrap={true} sx={{ color: theme => theme.palette.secondary.main }}>
              {t("flashquizz.first.slide.code") + "\u00A0:"}
            </Typography>
            <Typography
              marginLeft="1rem"
              fontSize="0.7rem"
              width="40%"
              sx={{ color: theme => theme.palette.text.secondary }}>
              {t("flashquizz.first.slide.text.generate.code")}
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ color: theme => theme.palette.secondary.main }}>
              {t("flashquizz.first.slide.url")}
            </Typography>
          </Box>
        </Card>
      </Box>
    </PaperStyled>
  );
};
