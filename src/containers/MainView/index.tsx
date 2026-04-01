import { Box, Button, SearchInput } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { ListTabs } from "@/components/ListTabs";
import { Tabs } from "@/components/Tabs";
import { HomeHeader } from "@/components/headers/HomeHeader";
import { Sidebar } from "@/containers/Sidebar";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/providers/TabsProvider";

import { AllModalContainer } from "../AllModalContainer";
import { AllQuizzContainer } from "../AllQuizzContainer";
import { HomeContainer, QuizzContainer, SearchContainer, mainViewWrapperStyle } from "./style";

export const MainView: FC = () => {
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { handleSearch } = useQuizzProvider();
  const { tabs, handleTab, selectedTab } = useTabsProvider();
  const { openModal } = useModalProvider();
  const { resetResources } = useQuizzSelectedProvider();

  const handleCreateQuizz = () => {
    resetResources();
    openModal(ModalEnum.CHOOSE_TEMPLATE);
  };

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleClick = () => {
    handleTab(tabs[0]);
  };

  return (
    <Box sx={mainViewWrapperStyle}>
      <HomeHeader onClickHeading={handleClick} onClickMenu={handleMenuClick}>
        {selectedTab.name === "flashquizz.home.tabs.myquizz" ? (
          <Button variant="contained" color="primary" onClick={handleCreateQuizz}>
            {t("flashquizz.home.create.quizz")}
          </Button>
        ) : null}
      </HomeHeader>
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <ListTabs onClose={handleSidebarClose} />
      </Sidebar>
      <HomeContainer>
        <Tabs />
        <QuizzContainer>
          <SearchContainer>
            <SearchInput
              sx={{ width: "100%" }}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                handleSearch(event.target.value);
              }}
            />
          </SearchContainer>
          <AllQuizzContainer />
        </QuizzContainer>
      </HomeContainer>
      <AllModalContainer />
    </Box>
  );
};
