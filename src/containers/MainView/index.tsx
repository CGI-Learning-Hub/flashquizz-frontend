import { SearchInput } from "@cgi-learning-hub/ui";
import { Box } from "@mui/material";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/HomeHeader";
import { Sidebar } from "@/containers/Sidebar";
import { Tabs } from "@/components/Tabs";
import { useQuizzProvider } from "@/providers/QuizzProvider";

import { HomeContainer, QuizzContainer, SearchContainer, mainViewWrapperStyle } from "./style";
import { AllQuizzContainer } from "../AllQuizzContainer";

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
    </Box>
  );
};
