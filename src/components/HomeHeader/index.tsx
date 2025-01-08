import { Button } from "@cgi-learning-hub/ui";
import MenuIcon from "@mui/icons-material/Menu";
import { Box, IconButton } from "@mui/material";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { flexStartBoxStyle } from "@/core/style/boxStyles";

import { CreateQuizzModal } from "../modals/CreateQuizzModal";
import { HomeHeaderWrapper, ImgStyle, MenuButtonStyle, NavLink, Title, boxButtonStyle, buttonStyle } from "./style";
import { HomeHeaderProps } from "./types";

export const HomeHeader: FC<HomeHeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState<boolean>(false);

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
      <Box sx={boxButtonStyle}>
        <Button color="primary" onClick={() => setModalOpen(true)} sx={buttonStyle} variant="contained">
          {t("flashquizz.home.create.quizz")}
        </Button>
      </Box>
      <CreateQuizzModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={() => {}} />
    </Box>
  );
};
