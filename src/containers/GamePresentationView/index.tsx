import { Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "motion/react";
import { FC, useEffect, useState } from "react";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { StopPresentationModal } from "@/components/modals/StopPresentationModal";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { IQuizGameState } from "@/core/enum/gameState";
import { useGameProvider } from "@/providers/GameProvider";
import { SlideContainerProvider } from "@/providers/SlideContainerProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { presentationSlideMap } from "@/utils/presentationSlideMap";
import { stopGameMessage } from "@/utils/websocketMessages/stopGameMessage";

import { handleBeforeUnload } from "./utils";

export const GamePresentationView: FC = () => {
  const { currentStep } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const [isStopModalOpen, setIsStopModalOpen] = useState(false);

  const handleLeaveGame = () => {
    sendMessage(stopGameMessage);
  };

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

  const openStopModal = () => {
    setIsStopModalOpen(true);
  };

  const closeStopModal = () => {
    setIsStopModalOpen(false);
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
      <StopPresentationModal open={isStopModalOpen} onClose={closeStopModal} handleStop={handleLeaveGame} />
    </Stack>
  );
};
