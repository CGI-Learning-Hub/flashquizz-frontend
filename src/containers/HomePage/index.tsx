"use client";

import { Box } from "@mui/material";
import { FC } from "react";

import { Header } from "@/components/Header";
import { MainView } from "@/containers/MainView";

import { HomepageStyle, MainWrapper } from "./style";
import { headerImages } from "./utils";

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
