import { Button, Loader, Stack, useMediaQuery } from "@cgi-learning-hub/ui";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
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

import { CreateGameResponse } from "./types";

export const QuizzView: FC = () => {
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { tabs, handleTab } = useTabsProvider();
  const { currentQuestion, setCurrent } = useCurrentSlideProvider();
  const router = useRouter();
  const params = useParams();
  const { refetch } = useQuizzProvider();
  const { data: quizz } = useGetOneQuizzQuery(params.quizzId as string, {
    refetchOnMountOrArgChange: true,
  });
  const [createGame] = useCreateGameMutation();
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("laptop"));
  const [isNavigating, setIsNavigating] = useState(false);

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleClick = () => {
    setIsNavigating(true);
    setCurrent({ question: null, inputs: null });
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
      <Stack flex={1} direction="row" sx={{ minHeight: 0, padding: "2rem 1.5rem 1.5rem" }}>
        {isLargeScreen ? <AllSlidesContainer quizzTitle={quizz.title} /> : null}
        <Stack
          flex={1}
          direction={isLargeScreen ? "row" : "column"}
          spacing={2}
          sx={{
            minWidth: 0,
            overflowY: isLargeScreen ? "visible" : "auto",
            paddingLeft: isLargeScreen ? 2 : 3,
          }}>
          {currentQuestion ? <QuestionTypeContainer question={currentQuestion} /> : null}
          {isNavigating ? <Loader /> : <SlideContainer title={quizz.title} />}
        </Stack>
      </Stack>
    </Stack>
  );
};
