import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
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

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();
  const {
    currentQuestion,
    game,
    gameMembersSize,
    currentStep,
    setCurrentStep,
    allAnswersSize,
    allPlayersSize,
    allResults,
    maxQuestionSize,
    rankingList,
  } = useGameProvider();
  const environment = useEnvironment();
  const route = useRouter();
  const { sendMessage } = useWebSocket();
  const slideRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState<number>(0);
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

  const handleLeaveGame = () => {
    setCurrentStep(IQuizGameState.WAITING);
    route.push("/");
  };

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
