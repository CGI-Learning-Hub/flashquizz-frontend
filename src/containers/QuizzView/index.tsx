import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { Box } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/HomeHeader";
import { AllSlidesContainer } from "@/containers/AllSlidesContainer";
import { QuestionTypeContainer } from "@/containers/QuestionTypeContainer";
import { Sidebar } from "@/containers/Sidebar";
import { SlideContainer } from "@/containers/SlideContainer";
import { ChoiceProvider } from "@/providers/ChoicesProvider";
import { CurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlidesProvider } from "@/providers/SlidesProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { useGetOneQuizzQuery } from "@/services/api/quizz.service";

import { quizzViewContainerStyle, quizzViewWrapperStyle } from "./style";
import { QuizzViewProps } from "./types";

export const QuizzView: FC<QuizzViewProps> = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const route = useRouter();
  const params = useParams();
  const { data: quizz } = useGetOneQuizzQuery(params.quizzId as string);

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
        title={quizz?.title ?? ""}
        onMenuClick={handleMenuClick}
        onHandleClick={handleClick}
        isVisibleButton={true}
        onActionClick={handlePresentationQuizz}
        buttonText={"flashquizz.presentation"}
        icon1={<KeyboardArrowRightIcon sx={{ fontSize: " 2rem", color: theme => theme.palette.grey.main }} />}
        icon2={<PlayCircleIcon sx={{ mr: 1 }} />}
        padding="0.5rem 1.5rem"
      />
      <SlidesProvider>
        <CurrentSlideProvider>
          <ChoiceProvider>
            <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
              <AllSlidesContainer />
            </Sidebar>
            <Box sx={quizzViewContainerStyle}>
              <AllSlidesContainer />
              <QuestionTypeContainer />

              <SlideContainer />
            </Box>
          </ChoiceProvider>
        </CurrentSlideProvider>
      </SlidesProvider>
    </Box>
  );
};
