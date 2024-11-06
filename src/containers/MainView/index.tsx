import { Box } from "@mui/material";
import { FC } from "react";
import { HomeContainer, mainViewWrapperStyle, QuizzContainer } from "./style";
import { HomeHeader } from "@/components/HomeHeader";
import { Tabs } from "@/components/Tabs";
import { TabItem } from "@/components/Tabs/types";
import { SearchBar } from "@/components/SearchBar";
import { AllQuizz } from "@/components/AllQuizz";

export const MainView: FC = () => {

  const tabs: TabItem[] = [

  ]

  return (
    <Box sx={mainViewWrapperStyle}>
      <HomeHeader />
      <HomeContainer>
        <Tabs 
          tabs={tabs}
        />
        <QuizzContainer>
          <SearchBar />
          <AllQuizz />
        </QuizzContainer>
      </HomeContainer>
    </Box>
  );
};
