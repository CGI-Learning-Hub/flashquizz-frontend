import { Loader } from "@cgi-learning-hub/ui";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { Box, useMediaQuery } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { HomeHeader } from "@/components/headers/HomeHeader";
import { AllSlidesContainer } from "@/containers/AllSlidesContainer";
import { QuestionTypeContainer } from "@/containers/QuestionTypeContainer";
import { Sidebar } from "@/containers/Sidebar";
import { SlideContainer } from "@/containers/SlideContainer";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { useCreateGameMutation } from "@/services/api/game";
import { useGetOneQuizzQuery } from "@/services/api/quizz.service";

import { containerWrapperStyle, quizzViewContainerStyle, quizzViewWrapperStyle } from "./style";
import { CreateGameResponse } from "./types";

export const QuizzView: FC = () => {
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const { currentQuestion } = useCurrentSlideProvider();
  const router = useRouter();
  const params = useParams();
  const { refetch } = useQuizzProvider();
  const { data: quizz } = useGetOneQuizzQuery(params.quizzId as string, {
    refetchOnMountOrArgChange: true,
  });
  const [createGame] = useCreateGameMutation();
  const isSmallScreen = useMediaQuery(theme => theme.breakpoints.down("laptop"));

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleClick = () => {
    handleTab(tabs[0]);
    void refetch();
    router.push("/quiz");
  };

  const handlePresentationClick = async () => {
    const response = (await createGame({ quizzId: params.quizzId as string })) as unknown as CreateGameResponse;

    if ("error" in response && response.error) {
      console.error("Erreur lors de la création du jeu:", response.error);
      toast.error(t("flashquizz.error.createGame"));
      return;
    }

    const gameCode = response.data?.code;
    if (!gameCode) {
      console.error("Code du jeu manquant dans la réponse.");
      toast.error(t("flashquizz.error.invalidGameCode"));
      return;
    }

    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((error: unknown) => {
        console.error("Erreur plein écran:", error);
      });
    }

    router.push(`/game/${gameCode}`);
  };

  useEffect(() => {
    if (quizz?.gameActive) {
      router.push(`/game/${quizz.gameActive}`);
    }
  }, [quizz, router]);

  if (!quizz || quizz.gameActive) {
    return <Loader />;
  }

  return (
    <Box sx={quizzViewWrapperStyle}>
      <HomeHeader
        title={quizz.title}
        onMenuClick={handleMenuClick}
        onHandleClick={handleClick}
        isVisibleButton={true}
        onActionClick={() => {
          void handlePresentationClick();
        }}
        buttonText={"flashquizz.presentation"}
        separatorIcon={<KeyboardArrowRightIcon sx={{ fontSize: " 2rem", color: theme => theme.palette.grey.main }} />}
        buttonIcon={<PlayCircleIcon sx={{ mr: 1 }} />}
        padding="0.5rem 1.5rem"
      />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <AllSlidesContainer handleSidebarClose={handleSidebarClose} />
      </Sidebar>
      <Box sx={quizzViewContainerStyle}>
        {!isSmallScreen && <AllSlidesContainer quizzTitle={quizz.title} />}
        <Box sx={containerWrapperStyle}>
          {!!currentQuestion && <QuestionTypeContainer question={currentQuestion} />}
          <SlideContainer title={quizz.title} />
        </Box>
      </Box>
    </Box>
  );
};
