import { Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { StopPresentationModal } from "@/components/modals/StopPresentationModal";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { IQuizGameState } from "@/core/enum/gameState";
import { useGame } from "@/providers/GameProvider";
import { SlideContainerProvider } from "@/providers/SlideContainerProvider";
import { presentationSlideMap } from "@/utils/presentationSlideMap";

import { handleBeforeUnload } from "./utils";

export const GamePresentationView: FC = () => {
  const { currentStep, stop } = useGame();
  const router = useRouter();
  const [isStopModalOpen, setIsStopModalOpen] = useState(false);

  useEffect(() => {
    if (currentStep !== IQuizGameState.QUIZ_ENDED) return;

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("unload", stop);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("unload", stop);
    };
  }, [currentStep, stop]);

  const openStopModal = () => {
    setIsStopModalOpen(true);
  };

  const closeStopModal = () => {
    setIsStopModalOpen(false);
  };

  const stopGame = () => {
    stop();
    router.replace("/quiz");
  };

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
        HeaderComponent={<GamePresentationHeader onClickStop={openStopModal} />}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            style={{ width: "100%", height: "100%" }}>
            <PresentationSlide {...presentationSlideMap[currentStep]} />
          </motion.div>
        </AnimatePresence>
      </SlideContainerProvider>
      <StopPresentationModal open={isStopModalOpen} onClose={closeStopModal} handleStop={stopGame} />
    </Stack>
  );
};
