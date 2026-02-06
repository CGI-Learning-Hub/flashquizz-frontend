import { AnimatePresence, motion } from "framer-motion";
import { useParams } from "next/navigation";
import { FC, useEffect, useState } from "react";

import { PlayerScreen } from "@/components/PlayerScreen";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { GameLogoutModal } from "@/components/modals/GameLogoutModal";
import { IQuizGameState } from "@/core/enum/gameState";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { leaveGameMessage } from "@/utils/websocketMessages/leaveGameMessage";

export const GamePlayerView: FC = () => {
  const { currentStep } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const params = useParams();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentStep]);

  const openLogoutModal = () => {
    setIsModalOpen(true);
  };

  const closeLogoutModal = () => {
    setIsModalOpen(false);
  };

  const handleLogout = async () => {
    sendMessage(leaveGameMessage);
    localStorage.removeItem(`user:${params.code}`);
  };

  return (
    <>
      {currentStep === IQuizGameState.PLAYER_ACCESS ? (
        <PlayerPseudo onLogout={openLogoutModal} />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              width: "100%",
              height: "100%",
            }}>
            <PlayerScreen onLogoutConfirmed={handleLogout} onLogoutRequest={openLogoutModal} />
          </motion.div>
        </AnimatePresence>
      )}
      <GameLogoutModal open={isModalOpen} onClose={closeLogoutModal} handleLogout={handleLogout} />
    </>
  );
};
