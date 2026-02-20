import { Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";

import { presentationSlideMap } from "@/features/present/utils/slideMap";
import { GameStep } from "@/shared/enums/gameStep";
import { useGame } from "@/shared/providers/GameProvider";
import { SlideContainerProvider } from "@/shared/providers/SlideContainerProvider";
import { handleBeforeUnload } from "@/shared/utils/beforeUnload";

import { GamePresentationHeader } from "./GamePresentationHeader";
import { PresentationSlide } from "./PresentationSlide";
import { StopPresentationModal } from "./StopPresentationModal";

export const GamePresentationView: FC = () => {
  const { currentStep, stop } = useGame();
  const router = useRouter();
  const [isStopModalOpen, setIsStopModalOpen] = useState(false);

  useEffect(() => {
    if (currentStep !== GameStep.QUIZ_ENDED) return;

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("unload", stop);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("unload", stop);
    };
  }, [currentStep, stop]);

  useEffect(() => {
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((error: unknown) => {
        console.error(error);
      });
    }
  }, []);

  const openStopModal = () => {
    setIsStopModalOpen(true);
  };

  const closeStopModal = () => {
    setIsStopModalOpen(false);
  };

  const stopGame = () => {
    void handleStopGame();
  };

  const handleStopGame = async () => {
    closeStopModal();
    stop();
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch((error: unknown) => {
        console.error(error);
      });
    }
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
