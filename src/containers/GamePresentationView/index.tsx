import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FC, ReactNode, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { StopPresentationModal } from "@/components/modals/StopPresentationModal";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationClassementSlide } from "@/components/slides/PresentationClassementSlide";
import { PresentationEndSlide } from "@/components/slides/PresentationEndSlide";
import { PresentationResultsSlide } from "@/components/slides/PresentationResultsSlide";
import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
import { Slide } from "@/components/slides/Slide";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";
import { SlideSizeProvider } from "@/providers/SlideSizeProvider";

import { GameState } from "./enums";

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();
  const { questions, quizzId, currentQuestion, setCurrentQuestion } = useGameProvider();
  const environment = useEnvironment();
  const route = useRouter();
  const slideRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState<number>(0);

  const [gameState, setGameState] = useState<GameState>(GameState.FIRST);
  const [openStopPresentationModal, setOpenStopPresentationModal] = useState(false);

  const handleTimerEnd = () => {
    setGameState(GameState.STARTED);
  };

  const slideMap: Record<GameState, ReactNode> = {
    [GameState.FIRST]: <FirstSlide title="Le titre de mon quiz" isPresentation />,
    [GameState.WAITING]: (
      <PresentationWaitingSlide
        title="Le quiz va démarrer..."
        timerDuration={parseInt(environment.transitionTime)}
        handleEndTimer={handleTimerEnd}
      />
    ),
    [GameState.STARTED]: <PresentationStartSlide question={currentQuestion} />,
    [GameState.QUESTION]: (
      <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
        <Slide question={currentQuestion} />
      </Box>
    ),
    [GameState.RESULTS]: <PresentationResultsSlide question={currentQuestion} />,
    [GameState.CLASSMENT]: <PresentationClassementSlide />,
    [GameState.ENDED]: <PresentationEndSlide />,
  };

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

  // TODELETE AFTER TESTING
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        if (gameState === GameState.STARTED && currentQuestion.orderNum > 1) {
          setCurrentQuestion(questions[currentQuestion.orderNum - 2]);
          setGameState(GameState.CLASSMENT);
          return;
        }
        if (gameState > GameState.FIRST) {
          setGameState(prevState => prevState - 1);
          return;
        }
      }
      if (event.key === "ArrowRight") {
        if (gameState === GameState.CLASSMENT && currentQuestion.orderNum < questions.length) {
          setCurrentQuestion(questions[currentQuestion.orderNum]);
          setGameState(GameState.STARTED);
          return;
        }
        if (gameState < GameState.ENDED) {
          setGameState(prevState => prevState + 1);
          return;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [gameState]);

  const handleLeaveGame = () => {
    setGameState(GameState.FIRST);
    route.push(questions.length ? `/quizzes/${quizzId}` : "/");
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
              key={gameState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.1,
              }}>
              {slideMap[gameState]}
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
