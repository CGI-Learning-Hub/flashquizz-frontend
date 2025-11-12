import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { StopPresentationModal } from "@/components/modals/StopPresentationModal";
import { IQuizGameState } from "@/core/enum/gameState";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";
import { SlideSizeProvider } from "@/providers/SlideSizeProvider";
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
  const slideRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState<number>(0);
  const [openStopPresentationModal, setOpenStopPresentationModal] = useState(false);
  const [rankingDisplayCount, setRankingDisplayCount] = useState(0);
  const previousStepRef = useRef<IQuizGameState | null>(null);

  useEffect(() => {
    if (currentStep === IQuizGameState.DISPLAY_RANKING && previousStepRef.current !== IQuizGameState.DISPLAY_RANKING) {
      setRankingDisplayCount(prev => prev + 1);
    }
    previousStepRef.current = currentStep;
  }, [currentStep]);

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
    isFirstRanking: rankingDisplayCount === 1,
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

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      if (slideRef.current) {
        setSlideWidth(slideRef.current.clientWidth);
      }
    });

    if (slideRef.current) {
      resizeObserver.observe(slideRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <Box height="100%" display="flex" flexDirection="column" alignItems="center">
      <GamePresentationHeader
        handleClick={() => {
          setOpenStopPresentationModal(true);
        }}
        buttonText={t("flashquizz.game.stop.presentation")}
        buttonIcon={<LogoutIcon />}
        width={slideWidth}
      />
      <Box
        ref={slideRef}
        height="100%"
        maxHeight="90%"
        width="auto"
        maxWidth="100%"
        sx={{ aspectRatio: "16/9" }}
        position="relative">
        <SlideSizeProvider id="game-presentation">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.1,
              }}>
              {slideMap[currentStep]}
            </motion.div>
          </AnimatePresence>
        </SlideSizeProvider>
      </Box>
      <StopPresentationModal
        open={openStopPresentationModal}
        onClose={() => {
          setOpenStopPresentationModal(false);
        }}
        handleStop={handleLeaveGame}
      />
    </Box>
  );
};
