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
import { useTabsProvider } from "@/providers/TabsProvider";

import { HomeHeaderWrapper, ImgStyle, MenuButtonStyle, NavLink, Title, boxButtonStyle, buttonStyle } from "./style";
import { HomeHeaderProps } from "./types";

export const HomeHeader: FC<HomeHeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const { openModal } = useModalProvider();
  const { resetResources } = useQuizzSelectedProvider();
  const { tabs, handleTab, selectedTab } = useTabsProvider();

  const handleCreateQuizz = () => {
    resetResources();
    openModal(ModalEnum.CREATE_QUIZZ);
  };

  const handleClick = () => {
    handleTab(tabs[0]);
  };

  return (
    <Box sx={HomeHeaderWrapper}>
      <Box sx={MenuButtonStyle}>
        <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Box sx={flexStartBoxStyle}>
        <Box component="img" src="/images/logo.svg" alt="Logo Flashquizz" sx={ImgStyle} onClick={handleClick} />
        <Title>
          <NavLink href="/" onClick={handleClick}>
            {METATITLE}
          </NavLink>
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
