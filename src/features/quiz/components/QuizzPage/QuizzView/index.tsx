import { Button, Loader, Stack, useMediaQuery } from "@cgi-learning-hub/ui";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { useParams, useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { HomeHeader } from "@/features/quiz/components/HomeHeader";
import { Sidebar } from "@/features/quiz/components/Sidebar";
import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { useQuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { useTabsProvider } from "@/features/quiz/providers/TabsProvider";
import { useGetOneQuizzQuery } from "@/features/quiz/services/quiz.service";
import { useCreateGameMutation } from "@/shared/services/game.service";

import { AllSlidesContainer } from "./AllSlidesContainer";
import { QuestionTypeContainer } from "./QuestionTypeContainer";
import { SlideContainer } from "./SlideContainer";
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
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("laptop"));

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
    <Stack flex={1} sx={{ width: "100%", maxWidth: 1800, minHeight: 0 }}>
      <HomeHeader
        quizTitle={quizz.title}
        padding="1rem 1.5rem 0 1.5rem"
        onClickHeading={handleClick}
        onClickMenu={handleMenuClick}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<PlayCircleIcon />}
          onClick={() => void handlePresentationClick()}>
          {t("flashquizz.presentation")}
        </Button>
      </HomeHeader>
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <AllSlidesContainer handleSidebarClose={handleSidebarClose} />
      </Sidebar>
      <Stack flex={1} direction="row" sx={{ minHeight: 0, paddingTop: 2 }}>
        {isLargeScreen ? <AllSlidesContainer quizzTitle={quizz.title} /> : null}
        <Stack
          flex={1}
          direction={isLargeScreen ? "row" : "column"}
          spacing={2}
          sx={{
            minWidth: 0,
            overflowY: isLargeScreen ? "visible" : "auto",
            paddingRight: 3,
            paddingLeft: isLargeScreen ? 2 : 3,
          }}>
          {currentQuestion ? <QuestionTypeContainer question={currentQuestion} /> : null}
          <SlideContainer title={quizz.title} />
        </Stack>
      </Stack>
    </Stack>
  );
};
