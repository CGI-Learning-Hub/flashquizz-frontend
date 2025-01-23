import { Box, SearchInput } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/HomeHeader";
import { Tabs } from "@/components/Tabs";
import { Sidebar } from "@/containers/Sidebar";
import { useQuizzProvider } from "@/providers/QuizzProvider";

import { AllModalContainer } from "../AllModalContainer";
import { AllQuizzContainer } from "../AllQuizzContainer";
import { HomeContainer, QuizzContainer, SearchContainer, mainViewWrapperStyle } from "./style";

export const MainView: FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { handleSearch } = useQuizzProvider();

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <Box sx={mainViewWrapperStyle}>
      <HomeHeader onMenuClick={handleMenuClick} />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose} />
      <HomeContainer>
        <Tabs />
        <QuizzContainer>
          <SearchContainer>
            <SearchInput
              sx={{ width: "100%" }}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleSearch(event.target.value)}
            />
          </SearchContainer>
          <AllQuizzContainer />
        </QuizzContainer>
      </HomeContainer>
      <AllModalContainer />
    </Box>
  );
};
