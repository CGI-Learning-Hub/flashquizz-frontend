import Bin from "@mui/icons-material/DeleteForever";
import QuizIcon from "@mui/icons-material/Quiz";
import { SearchInput } from "@cgi-learning-hub/ui";
import { Box } from "@mui/material";
import { ChangeEventHandler, FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { AllQuizz } from "@/components/AllQuizz";
import { HomeHeader } from "@/components/HomeHeader";
import { Sidebar } from "@/components/Sidebar";
import { Tabs } from "@/components/Tabs";
import { TabItem } from "@/components/Tabs/types";

import { HomeContainer, QuizzContainer, SearchContainer, mainViewWrapperStyle } from "./style";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { QuizzActionBar } from "@/components/QuizzActionBar";

export const MainView: FC = () => {
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { handleSearch } = useQuizzProvider();

  const tabs: TabItem[] = [
    {
      name: t("flashquizz.home.tabs.myquizz"),
      icon: <QuizIcon />,
    },
    {
      name: t("flashquizz.home.tabs.bin"),
      icon: <Bin />,
    },
  ];

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <Box sx={mainViewWrapperStyle}>
      <HomeHeader onMenuClick={handleMenuClick} />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose} tabs={tabs} />
      <HomeContainer>
        <Tabs tabs={tabs} />
        <QuizzContainer>
          <SearchContainer>
            <SearchInput sx={{ width: "100%" }} onChange={(event) => handleSearch(event.target.value)}/>
          </SearchContainer>
          <AllQuizz />
        </QuizzContainer>
      </HomeContainer>
    </Box>
  );
};
