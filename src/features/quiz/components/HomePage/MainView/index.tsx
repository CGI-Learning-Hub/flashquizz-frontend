import { Box, Button, SearchInput } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { HomeHeader } from "@/features/quiz/components/HomeHeader";
import { Sidebar } from "@/features/quiz/components/Sidebar";
import { useModalProvider } from "@/features/quiz/providers/ModalProvider";
import { ModalEnum } from "@/features/quiz/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/features/quiz/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/features/quiz/providers/TabsProvider";

import { AllModalContainer } from "./AllModalContainer";
import { AllQuizzContainer } from "./AllQuizzContainer";
import { ListTabs } from "./ListTabs";
import { Tabs } from "./Tabs";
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
    openModal(ModalEnum.CREATE_QUIZZ);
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
