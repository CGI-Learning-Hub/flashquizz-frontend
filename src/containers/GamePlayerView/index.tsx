import { Box, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { AnswersDisplay } from "@/components/game/AnswersDisplay";
import { BeforeEachQuestion } from "@/components/game/BeforeEachQuestion";
import { CountdownPlayer } from "@/components/game/CountdownPlayer";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { SingleQuestionDisplay } from "@/components/game/SingleQuestionDisplay";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { GameLogoutModal } from "@/components/modals/GameLogoutModal";
import { useGameProvider } from "@/providers/GameProvider";

const QUIZ_STEPS_PLAYER = {
  PLAYER_ACCESS: "playerAccess",
  BEFORE_QUESTION: "beforeQueston",
  COUNTDOWN: "countdown",
  QUESTION_DISPLAY: "questionDisplay",
  ANSWER_SELECTION: "answer",
  QUIZ_END: "quizEnd",
};

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery("(max-width: 500px)");
  const { currentQuestion } = useGameProvider();
  const [currentStep, setCurrentStep] = useState(QUIZ_STEPS_PLAYER.PLAYER_ACCESS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  const handleLogoutModal = () => {
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    setCurrentStep(QUIZ_STEPS_PLAYER.PLAYER_ACCESS);
    setIsModalOpen(false);
  };

  const renderCurrentContent = () => {
    switch (currentStep) {
      case QUIZ_STEPS_PLAYER.PLAYER_ACCESS:
        return <PlayerPseudo isMobile={isMobile} logout={handleLogoutModal} />;
      case QUIZ_STEPS_PLAYER.BEFORE_QUESTION:
        return <BeforeEachQuestion handleLogout={handleLogoutModal} />;
      case QUIZ_STEPS_PLAYER.COUNTDOWN:
        return <CountdownPlayer isMobile={isMobile} count={0} />;
      case QUIZ_STEPS_PLAYER.QUESTION_DISPLAY:
        return <SingleQuestionDisplay handleLogout={handleLogoutModal} isMobile={isMobile} />;
      case QUIZ_STEPS_PLAYER.ANSWER_SELECTION:
        return (
          <AnswersDisplay
            question={currentQuestion}
            logout={handleLogoutModal}
            titleQuiz={"Quizz de culture générale"} /*TODO ADD title quiz */
            onTimerFinished={() => {}}
          />
        );
      case QUIZ_STEPS_PLAYER.QUIZ_END:
        return (
          <HeaderPlayer handleLogout={handleLogout}>
            <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" flex="1">
              <Typography fontSize="2.8rem" textAlign="center">
                {t("flashquizz.game.players.finished.quiz")}
              </Typography>
              <Typography fontStyle="italic">{t("flashquizz.game.players.finished.quiz.exit")}</Typography>
            </Box>
          </HeaderPlayer>
        );
      default:
        return null;
    }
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
          {renderCurrentContent()}
        </motion.div>
      </AnimatePresence>
      <GameLogoutModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
        }}
        handleLogout={handleLogout}
      />
    </>
  );
};
