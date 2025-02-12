import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/HomeHeader";
import { AllSlideContainer } from "@/containers/AllSlideContainer";
import { Sidebar } from "@/containers/Sidebar";
import { SlideContainer } from "@/containers/SlideContainer";
import { useTabsProvider } from "@/providers/TabsProvider";

import { quizzViewContainerStyle, quizzViewWrapperStyle } from "./style";
import { QuizzViewProps } from "./types";

export const QuizzView: FC<QuizzViewProps> = ({ quizz }) => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const route = useRouter();
  const handleMenuClick = () => {
    setSidebarOpen(true);
  };
  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };
  const handleClick = () => {
    handleTab(tabs[0]);
    route.push("/");
  };
  const handlePresentationQuizz = () => {};
  return (
    <Box sx={quizzViewWrapperStyle}>
      <HomeHeader
        title={quizz.title}
        onMenuClick={handleMenuClick}
        onHandleClick={handleClick}
        isVisibleButton={true}
        onActionClick={handlePresentationQuizz}
        buttonText={"flashquizz.presentation"}
        icon1={<KeyboardArrowRightIcon sx={{ fontSize: " 2rem", color: theme => theme.palette.grey.main }} />}
        icon2={<PlayCircleIcon sx={{ mr: 1 }} />}
      />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose} />
      <Box sx={quizzViewContainerStyle}>
        <AllSlideContainer />
        <SlideContainer />
      </Box>
    </Box>
  );
};
