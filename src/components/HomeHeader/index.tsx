import { Box, Button } from "@cgi-learning-hub/ui";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { flexStartBoxStyle } from "@/core/style/boxStyles";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";

import { HomeHeaderWrapper, ImgStyle, MenuButtonStyle, NavLink, Title, boxButtonStyle, buttonStyle } from "./style";
import { HomeHeaderProps } from "./types";
import { useTabsProvider } from "@/providers/TabsProvider";

export const HomeHeader: FC<HomeHeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const { openModal } = useModalProvider();
  const { resetResources } = useQuizzSelectedProvider();
  const { selectedTab } = useTabsProvider();
 
  const handleCreateQuizz = () => {
    resetResources();
    openModal(ModalEnum.CREATE_QUIZZ);
  };

  return (
    <Box sx={HomeHeaderWrapper}>
      <Box sx={MenuButtonStyle}>
        <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Box sx={flexStartBoxStyle}>
        <Box component="img" src="/images/logo.svg" alt="Logo Flashquizz" sx={ImgStyle} />
        <Title>
          <NavLink href="/">{METATITLE}</NavLink>
        </Title>
      </Box>
      {selectedTab.name === "flashquizz.home.tabs.myquizz" && (
        <Box sx={boxButtonStyle}>
          <Button color="primary" onClick={handleCreateQuizz} sx={buttonStyle} variant="contained">
            {t("flashquizz.home.create.quizz")}
          </Button>
        </Box>
      )}
    </Box>
  );
};
