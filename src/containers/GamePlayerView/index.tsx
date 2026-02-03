import { HexaColor, useMediaQuery } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { GameLogoutModal } from "@/components/modals/GameLogoutModal";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketJoinOnlyPayload, IWebsocketJoinPayload } from "@/types/websocket/responses/IWebsocketResponse";
import { createPlayerSlideMap } from "@/utils/playerSlideMap";
import { leaveGameMessage } from "@/utils/websocketMessages/leaveGameMessage";

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));
  const { currentQuestion, currentStep, maxQuestionSize } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();
  const { data: session } = useSession();
  const params = useParams();
  const handleLogoutModal = () => {
    setIsModalOpen(true);
  };

  const handleLogout = async () => {
    sendMessage(leaveGameMessage);
    localStorage.removeItem(`user:${params.code}`);
  };

  const handleAccess = (pseudo: string, color: HexaColor) => {
    const user = localStorage.getItem(`user:${params.code}`);
    const parsedUser = user ? (JSON.parse(user) as IWebsocketJoinOnlyPayload) : null;
    const id = parsedUser?.id ?? null;
    const externalId = session ? session.user.id : null;

    const joinMessage: IWebsocketJoinPayload = {
      type: IWebsocketResponseType.JOIN,
      payload: {
        username: pseudo,
        color,
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-conversion
        ...(id && { id: id.toString() }),
        ...(externalId && { externalId }),
      },
    };

    sendMessage(JSON.stringify(joinMessage));
  };

  const slideMap = createPlayerSlideMap({
    isMobile,
    currentQuestion,
    handleLogoutModal,
    handleAccess,
    handleLogout,
    t,
    currentQuestionNumber: currentQuestion?.orderNum,
    maxQuestionSize,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentStep]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.2,
          }}
          style={{
            width: "100vw",
            height: "100vh",
          }}>
          {slideMap[currentStep]}
        </motion.div>
      </AnimatePresence>
      <GameLogoutModal open={isModalOpen} onClose={handleCloseModal} handleLogout={handleLogout} />
    </>
  );
};
