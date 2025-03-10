import { Box, Button } from "@cgi-learning-hub/ui";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { flexStartBoxStyle } from "@/core/style/boxStyles";

import { HomeHeaderWrapper, ImgStyle, MenuButtonStyle, NavLink, Title, boxButtonStyle, buttonStyle } from "./style";
import { HomeHeaderProps } from "./types";

export const HomeHeader: FC<HomeHeaderProps> = ({
  title,
  onMenuClick,
  onHandleClick,
  isVisibleButton,
  onActionClick,
  buttonText,
  icon1,
  icon2,
  padding,
}) => {
  const { t } = useTranslation();

  return (
    <HomeHeaderWrapper padding={padding}>
      <Box sx={MenuButtonStyle}>
        <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Box sx={flexStartBoxStyle}>
        <Box
          component="img"
          src="/images/logo.svg"
          alt="Logo Flashquizz"
          marginRight={icon1 ? "none" : ".5rem"}
          sx={ImgStyle}
          onClick={onHandleClick}
        />
        {icon1}
        <Title>
          <NavLink href="/" onClick={onHandleClick}>
            {title}
          </NavLink>
        </Title>
      </Box>
      {isVisibleButton && (
        <Box sx={boxButtonStyle}>
          <Button color="primary" onClick={onActionClick} sx={buttonStyle} variant="contained" startIcon={icon2}>
            {t(buttonText)}
          </Button>
        </Box>
      )}
    </HomeHeaderWrapper>
  );
};
