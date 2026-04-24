import { Button, EmptyState, Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FC, ReactNode, useEffect, useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { EmptyStateFlashquizz } from "@/components/SVG/EmptyStateFlashquizz";
import { AnswersDisplay } from "@/components/game/AnswersDisplay";
import { CountdownPlayer } from "@/components/game/CountdownPlayer";
import { FinishedMessage } from "@/components/game/FinishedMessage";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { SingleQuestionDisplay } from "@/components/game/SingleQuestionDisplay";
import { WaitingMessage } from "@/components/game/WaitingMessage";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { LeaveGameModal } from "@/components/modals/LeaveGameModal";
import { GameStep } from "@/core/enum/gameStep";
import { QuestionType } from "@/core/enum/questionType";
import { useGame } from "@/providers/GameProvider";
import { handleBeforeUnload } from "@/utils/beforeUnload";

export const GamePlayerView: FC = () => {
  const { t } = useTranslation();
  const { connectionStatus, currentStep, currentQuestion, game, maxQuestionSize, leave } = useGame();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const isPresentationQuestion = currentQuestion?.type === QuestionType.PRESENTATION;
  const isWordCloudQuestion = currentQuestion?.type === QuestionType.WORD_CLOUD;
  const isLastQuestion = currentQuestion?.orderNum === maxQuestionSize;
  const isQuizOver =
    (currentStep === GameStep.DISPLAY_RANKING && isLastQuestion) ||
    [GameStep.QUIZ_ENDED, GameStep.STOPPED].includes(currentStep);

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    if (currentStep === GameStep.STOPPED) {
      router.replace("/");
    }
  }, [currentStep]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentStep]);

  const openLeaveModal = () => {
    setIsModalOpen(true);
  };

  const closeLeaveModal = () => {
    setIsModalOpen(false);
  };

  const leaveGame = () => {
    closeLeaveModal();
    leave();
    router.replace("/");
  };

  const handleClickRetry = () => {
    router.refresh();
  };

  const renderCurrentStep = (): ReactNode => {
    if (currentStep === GameStep.COUNTDOWN) {
      return <CountdownPlayer />;
    }
    if (currentStep === GameStep.QUESTION_DISPLAY && !isPresentationQuestion) {
      return <SingleQuestionDisplay />;
    }
    if (currentStep === GameStep.DISPLAY_RESULTS && isWordCloudQuestion) {
      return <WaitingMessage />;
    }
    if ([GameStep.ANSWER_SELECTION, GameStep.DISPLAY_RESULTS].includes(currentStep) && !isPresentationQuestion) {
      return <AnswersDisplay />;
    }
    if (isQuizOver) {
      return <FinishedMessage />;
    }
    return <WaitingMessage />;
  };

  if (connectionStatus === "failed") {
    return (
      <EmptyState
        image={<EmptyStateFlashquizz />}
        title={t("flashquizz.error.connectionClosed")}
        footer={
          <Button variant="contained" color="primary" onClick={handleClickRetry}>
            {t("flashquizz.retry")}
          </Button>
        }
        slotProps={{
          title: {
            component: "h1",
            fontWeight: 400,
          },
        }}
      />
    );
  }

  return (
    <>
      {currentStep === GameStep.PLAYER_ACCESS && game?.quizz.public ? (
        <PlayerPseudo onLogout={openLeaveModal} />
      ) : (
        <Stack
          sx={{
            width: "100%",
            height: "100%",
            padding: { mobile: "1rem 1.75rem", tablet: "2rem 3.3rem", laptop: "3rem 5rem" },
            bgcolor: currentStep === GameStep.COUNTDOWN ? "primary.main" : undefined,
            transition: "background-color 0.3s ease",
          }}>
          <HeaderPlayer onLogout={isQuizOver ? leaveGame : openLeaveModal} />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                display: "flex",
                flex: 1,
              }}>
              {renderCurrentStep()}
            </motion.div>
          </AnimatePresence>
        </Stack>
      )}
      <LeaveGameModal open={isModalOpen} onClose={closeLeaveModal} onLeave={leaveGame} />
    </>
  );
};
