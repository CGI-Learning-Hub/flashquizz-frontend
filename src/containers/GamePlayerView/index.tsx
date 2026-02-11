import { Stack } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { FC, ReactNode, useEffect, useLayoutEffect, useState } from "react";

import { AnswersDisplay } from "@/components/game/AnswersDisplay";
import { CountdownPlayer } from "@/components/game/CountdownPlayer";
import { FinishedMessage } from "@/components/game/FinishedMessage";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { SingleQuestionDisplay } from "@/components/game/SingleQuestionDisplay";
import { WaitingMessage } from "@/components/game/WaitingMessage";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { LeaveGameModal } from "@/components/modals/LeaveGameModal";
import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { useGame } from "@/providers/GameProvider";

export const GamePlayerView: FC = () => {
  const { currentStep, currentQuestion, maxQuestionSize, leave } = useGame();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const isPresentationQuestion = currentQuestion?.type === QuestionType.PRESENTATION;
  const isLastQuestion = currentQuestion?.orderNum === maxQuestionSize;
  const isQuizOver =
    (currentStep === IQuizGameState.DISPLAY_RANKING && isLastQuestion) ||
    [IQuizGameState.QUIZ_ENDED, IQuizGameState.STOPPED].includes(currentStep);

  useEffect(() => {
    window.addEventListener("unload", leave);

    return () => {
      window.removeEventListener("unload", leave);
    };
  }, [leave]);

  useEffect(() => {
    if (currentStep === IQuizGameState.STOPPED) {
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
    leave();
    router.replace("/");
  };

  const renderCurrentStep = (): ReactNode => {
    if (currentStep === IQuizGameState.COUNTDOWN) {
      return <CountdownPlayer />;
    }
    if (currentStep === IQuizGameState.QUESTION_DISPLAY && !isPresentationQuestion) {
      return <SingleQuestionDisplay />;
    }
    if (
      [IQuizGameState.ANSWER_SELECTION, IQuizGameState.DISPLAY_RESULTS].includes(currentStep) &&
      !isPresentationQuestion
    ) {
      return <AnswersDisplay />;
    }
    if (isQuizOver) {
      return <FinishedMessage />;
    }
    return <WaitingMessage />;
  };

  return (
    <>
      {currentStep === IQuizGameState.PLAYER_ACCESS ? (
        <PlayerPseudo onLogout={openLeaveModal} />
      ) : (
        <Stack
          sx={{
            width: "100%",
            height: "100%",
            padding: { mobile: "1rem 1.75rem", tablet: "2rem 3.3rem", laptop: "3rem 5rem" },
            bgcolor: currentStep === IQuizGameState.COUNTDOWN ? "primary.main" : undefined,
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
