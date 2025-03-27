import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { Box, useMediaQuery } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/HomeHeader";
import { AllSlidesContainer } from "@/containers/AllSlidesContainer";
import { QuestionTypeContainer } from "@/containers/QuestionTypeContainer";
import { Sidebar } from "@/containers/Sidebar";
import { SlideContainer } from "@/containers/SlideContainer";
import { ChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { useGetOneQuizzQuery } from "@/services/api/quizz.service";

import { SlideContainerWrapper, quizzViewContainerStyle, quizzViewWrapperStyle } from "./style";
import { QuizzViewProps } from "./types";

export const QuizzView: FC<QuizzViewProps> = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const { showFirstSlide } = useCurrentSlideProvider();
  const route = useRouter();
  const params = useParams();
  const { refetch } = useQuizzProvider();
  const { data: quizz } = useGetOneQuizzQuery(params.quizzId as string, {
    refetchOnMountOrArgChange: true,
  });
  const isSmallestScreen = useMediaQuery("(max-width: 950px)");

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleClick = () => {
    handleTab(tabs[0]);
    refetch();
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
        separatorIcon={<KeyboardArrowRightIcon sx={{ fontSize: " 2rem", color: theme => theme.palette.grey.main }} />}
        buttonIcon={<PlayCircleIcon sx={{ mr: 1 }} />}
        padding="0.5rem 1.5rem"
      />
      <ChoiceProvider>
        <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
          <AllSlidesContainer />
        </Sidebar>
        <Box sx={quizzViewContainerStyle}>
          {!isSmallestScreen && <AllSlidesContainer quizzTitle={quizz?.title} />}
          <SlideContainerWrapper isSmallestScreen={isSmallestScreen}>
            {!showFirstSlide && <QuestionTypeContainer />}
            <SlideContainer title={quizz?.title} />
          </SlideContainerWrapper>
        </Box>
      </ChoiceProvider>
    </Box>
  );
};
