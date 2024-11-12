import { Button } from "@cgi-learning-hub/ui";
import MenuIcon from "@mui/icons-material/Menu";
import { Box, Breadcrumbs, IconButton, Link } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { flexStartBoxStyle } from "@/core/style/boxStyles";

import {
  BreadscrumbsStyle,
  HomeHeaderWrapper,
  Img,
  LinkStyle,
  MenuButtonStyle,
  boxButtonStyle,
  buttonStyle,
} from "./style";
import { HomeHeaderProps } from "./types";

export const HomeHeader: FC<HomeHeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();

  return (
    <HomeHeaderWrapper>
      <Box sx={MenuButtonStyle}>
        <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Box sx={flexStartBoxStyle}>
        <Img src="/images/logo.svg" alt="Logo Flashquizz" />
        <Breadcrumbs sx={BreadscrumbsStyle}>
          <Link underline="hover" color="inherit" href="/" sx={LinkStyle}>
            {METATITLE}
          </Link>
          <Link underline="hover" color="inherit" href="/" sx={LinkStyle}>
            {t("flashquizz.breadscumbs.home")}
          </Link>
        </Breadcrumbs>
      </Box>
      <Box sx={boxButtonStyle}>
        <Button color="primary" onClick={() => {}} style={buttonStyle}>
          {t("flashquizz.home.create.quizz")}
        </Button>
      </Box>
    </HomeHeaderWrapper>
  );
};
