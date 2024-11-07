"use client";

import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Header } from "@/components/Header";
import { headerImages } from "./utils";
import { HomepageStyle, MainWrapper } from "./style";
import { MainView } from "@/containers/MainView";
import { Box } from "@mui/material";

export const HomePage: FC = () => {

  // get config, si CRNA => mettre le headerImages sinon ne rien mettre
  
  return (
    <Box sx={HomepageStyle}>
      <Header items={headerImages} />
      <MainWrapper>
        <MainView />
      </MainWrapper>
    </Box>
  );
};
