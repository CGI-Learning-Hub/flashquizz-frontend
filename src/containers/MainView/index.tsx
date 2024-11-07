import { Box } from "@mui/material";
import { FC } from "react";
import { HomeContainer, mainViewWrapperStyle, QuizzContainer, SearchContainer } from "./style";
import { HomeHeader } from "@/components/HomeHeader";
import { Tabs } from "@/components/Tabs";
import { TabItem } from "@/components/Tabs/types";
import { SearchBar } from "@/components/SearchBar";
import { AllQuizz } from "@/components/AllQuizz";
import { useTranslation } from "react-i18next";
import QuizIcon from '@mui/icons-material/Quiz';
import Bin from '@mui/icons-material/DeleteForever';

export const MainView: FC = () => {

  const { t } = useTranslation();

  const tabs: TabItem[] = [
    {
      name: t("flashquizz.home.tabs.myquizz"),
      icon: <QuizIcon />
    },
    {
      name: t("flashquizz.home.tabs.bin"),
      icon: <Bin />
    }
  ]

  return (
    <Box sx={mainViewWrapperStyle}>
      <HomeHeader />
      <HomeContainer>
        <Tabs 
          tabs={tabs}
        />
        <QuizzContainer>
          <SearchContainer>
            <SearchBar />
          </SearchContainer>
          <AllQuizz />
        </QuizzContainer>
      </HomeContainer>
    </Box>
  );
};
