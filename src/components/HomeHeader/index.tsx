import { FC } from "react";
import { boxButtonStyle, BreadscrumbsStyle, buttonStyle, HomeHeaderWrapper, Img, LinkStyle } from "./style";
import { Box, Breadcrumbs, Link } from "@mui/material";
import { METATITLE } from "@/core/const";
import { useTranslation } from "react-i18next";
import { Button } from "@cgi-learning-hub/ui";

export const HomeHeader: FC = () => {

  const { t } = useTranslation();

  return (
    <HomeHeaderWrapper>
      <Box sx={BreadscrumbsStyle}>
        <Img
          src="/images/logo.svg"
          alt="Logo Flashquizz"
        />
        <Breadcrumbs>
          <Link underline="hover" color="inherit" href="/" sx={LinkStyle}>
            {METATITLE}
          </Link>
          <Link underline="hover" color="inherit" href="/" sx={LinkStyle}>
            {t("flashquizz.breadscumbs.home")}
          </Link>
        </Breadcrumbs>
      </Box>
      <Box sx={boxButtonStyle}>
        <Button
          color="primary"
          onClick={() => {}}
          style={buttonStyle}
        >
          {t("flashquizz.home.create.quizz")}
        </Button>
      </Box>
    </HomeHeaderWrapper>
  )
}