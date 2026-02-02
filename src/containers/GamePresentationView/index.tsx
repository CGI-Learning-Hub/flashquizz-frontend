import { Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { StopPresentationModal } from "@/components/modals/StopPresentationModal";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { IQuizGameState } from "@/core/enum/gameState";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";
import { SlideContainerProvider } from "@/providers/SlideContainerProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { createPresentationSlideMap } from "@/utils/presentationSlideMap";
import { showNextQuestionMessage } from "@/utils/websocketMessages/showNextQuestionMessage";
import { showRankingMessage } from "@/utils/websocketMessages/showRankingMessage";
import { showResultsMessage } from "@/utils/websocketMessages/showResultsMessage";
import { startQuizzMessage } from "@/utils/websocketMessages/startQuizzMessage";
import { stopGameMessage } from "@/utils/websocketMessages/stopGameMessage";

import { handleBeforeUnload } from "./utils";

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();
  const {
    currentQuestion,
    game,
    gameMembersSize,
    currentStep,
    allAnswersSize,
    allPlayersSize,
    allResults,
    maxQuestionSize,
    rankingList,
  } = useGameProvider();
  const environment = useEnvironment();
  const { sendMessage } = useWebSocket();
  const [openStopPresentationModal, setOpenStopPresentationModal] = useState(false);

  const startQuiz = () => {
    sendMessage(startQuizzMessage);
  };

  const showResults = () => {
    sendMessage(showResultsMessage);
  };

  const showRanking = () => {
    sendMessage(showRankingMessage);
  };

  const showNextQuestion = () => {
    sendMessage(showNextQuestionMessage);
  };

  const handleLeaveGame = () => {
    sendMessage(stopGameMessage);
  };

  const slideMap = createPresentationSlideMap({
    game,
    gameMembersSize,
    environment,
    currentQuestion,
    startQuiz,
    showResults,
    showRanking,
    showNextQuestion,
    allAnswersSize,
    allPlayersSize,
    allResults,
    maxQuestionSize,
    rankingList,
    t,
  });

  const handleUnload = () => {
    sendMessage(stopGameMessage);
  };

  useEffect(() => {
    if (currentStep !== IQuizGameState.QUIZ_ENDED) return;

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("unload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("unload", handleUnload);
    };
  }, [sendMessage, currentStep]);

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{
        width: "100%",
        height: "100%",
        padding: "2rem",
        boxSizing: "border-box",
        overflow: "hidden",
      }}>
      <SlideContainerProvider
        aspectRatio={16 / 9}
        HeaderComponent={
          <GamePresentationHeader
            onClickStop={() => {
              setOpenStopPresentationModal(true);
            }}
          />
        }>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            style={{ width: "100%", height: "100%" }}>
            <PresentationSlide
              header={
                ![IQuizGameState.WAITING, IQuizGameState.ANSWER_SELECTION, IQuizGameState.DISPLAY_RESULTS].includes(
                  currentStep,
                )
              }
              gameMembersSize={gameMembersSize}
              quizzTitle={game?.quizz.title}
              middleText={
                currentStep === IQuizGameState.DISPLAY_RANKING
                  ? t("flashquizz.slide.presentation.classement.title")
                  : undefined
              }>
              {slideMap[currentStep]}
            </PresentationSlide>
          </motion.div>
        </AnimatePresence>
      </SlideContainerProvider>
      <StopPresentationModal
        open={openStopPresentationModal}
        onClose={() => {
          setOpenStopPresentationModal(false);
        }}
        handleStop={handleLeaveGame}
      />
    </Stack>
  );
};
