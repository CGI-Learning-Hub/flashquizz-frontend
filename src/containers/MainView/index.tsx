import { Box, SearchInput } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";

import { ListTabs } from "@/components/ListTabs";
import { Tabs } from "@/components/Tabs";
import { HomeHeader } from "@/components/headers/HomeHeader";
import { Sidebar } from "@/containers/Sidebar";
import { METATITLE } from "@/core/consts/const";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/providers/TabsProvider";

import { AllModalContainer } from "../AllModalContainer";
import { AllQuizzContainer } from "../AllQuizzContainer";
import { HomeContainer, QuizzContainer, SearchContainer, mainViewWrapperStyle } from "./style";

export const MainView: FC = () => {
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
      <HomeHeader
        title={METATITLE}
        onMenuClick={handleMenuClick}
        onHandleClick={handleClick}
        isVisibleButton={selectedTab.name === "flashquizz.home.tabs.myquizz"}
        onActionClick={handleCreateQuizz}
        buttonText={"flashquizz.home.create.quizz"}
        padding="1.5rem 1.5rem"
      />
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
