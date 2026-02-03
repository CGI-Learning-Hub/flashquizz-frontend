import { Box, Button, Stack } from "@cgi-learning-hub/ui";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton, useMediaQuery } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "../../SVG/FlashQuizzLogo";
import { HomeHeaderWrapper, MenuButtonStyle, NavLink, Title, boxButtonStyle, buttonStyle } from "./style";
import { IHomeHeaderProps } from "./types";

export const HomeHeader: FC<IHomeHeaderProps> = ({
  title,
  onMenuClick,
  onHandleClick,
  isVisibleButton,
  onActionClick,
  buttonText,
  separatorIcon,
  buttonIcon,
  padding,
}) => {
  const { t } = useTranslation();
  const isSmallScreen = useMediaQuery(theme => theme.breakpoints.down("laptop"));

  return (
    <HomeHeaderWrapper padding={padding}>
      <Box sx={MenuButtonStyle}>
        <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Stack display="flex" flexDirection="row" alignItems="center" gap=".5rem">
        <FlashQuizzLogo width="3rem" height="3rem" onClick={onHandleClick} />
        {!isSmallScreen && <>{separatorIcon}</>}
        <Title sx={{ flex: 1 }}>
          <NavLink href="/quiz" onClick={onHandleClick}>
            {title}
          </NavLink>
        </Title>
      </Stack>
      {isVisibleButton && (
        <Box sx={boxButtonStyle}>
          <Button color="primary" onClick={onActionClick} sx={buttonStyle} variant="contained" startIcon={buttonIcon}>
            {t(buttonText)}
          </Button>
        </Box>
      )}
    </HomeHeaderWrapper>
  );
};
