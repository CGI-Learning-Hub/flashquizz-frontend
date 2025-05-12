import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { Box, useMediaQuery } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { FC, useState } from "react";

import { HomeHeader } from "@/components/headers/HomeHeader";
import { AllSlidesContainer } from "@/containers/AllSlidesContainer";
import { QuestionTypeContainer } from "@/containers/QuestionTypeContainer";
import { Sidebar } from "@/containers/Sidebar";
import { SlideContainer } from "@/containers/SlideContainer";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useGameProvider } from "@/providers/GameProvider";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { useGetOneQuizzQuery } from "@/services/api/quizz.service";

import { containerWrapperStyle, quizzViewContainerStyle, quizzViewWrapperStyle } from "./style";

export const QuizzView: FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const { currentQuestion } = useCurrentSlideProvider();
  const { questions, quizzId } = useSlidesProvider();
  const { setQuestions, setQuizzId } = useGameProvider();
  const router = useRouter();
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
    void refetch();
    router.push("/");
  };

  const handlePresentationClick = () => {
    setQuestions(questions.sort((a, b) => a.orderNum - b.orderNum));
    setQuizzId(quizzId);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((error: unknown) => {
        console.error("Erreur plein écran:", error);
      });
    }
    router.push("/game");
  };

  return (
    <Box sx={quizzViewWrapperStyle}>
      <HomeHeader
        title={quizz?.title ?? ""}
        onMenuClick={handleMenuClick}
        onHandleClick={handleClick}
        isVisibleButton={true}
        onActionClick={handlePresentationClick}
        buttonText={"flashquizz.presentation"}
        separatorIcon={<KeyboardArrowRightIcon sx={{ fontSize: " 2rem", color: theme => theme.palette.grey.main }} />}
        buttonIcon={<PlayCircleIcon sx={{ mr: 1 }} />}
        padding="0.5rem 1.5rem"
      />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <AllSlidesContainer handleSidebarClose={handleSidebarClose} />
      </Sidebar>
      <Box sx={quizzViewContainerStyle}>
        {!isSmallestScreen && <AllSlidesContainer quizzTitle={quizz?.title} />}
        <Box sx={containerWrapperStyle}>
          {!!currentQuestion && <QuestionTypeContainer question={currentQuestion} />}
          <SlideContainer title={quizz?.title} />
        </Box>
      </Box>
    </Box>
  );
};
