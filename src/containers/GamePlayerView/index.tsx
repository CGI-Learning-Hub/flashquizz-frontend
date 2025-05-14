import { Box, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { AnswersDisplay } from "@/components/game/AnswersDisplay";
import { BeforeEachQuestion } from "@/components/game/BeforeEachQuestion";
import { CountdownPlayer } from "@/components/game/CountdownPlayer";
import { PlayerAccess } from "@/components/game/PlayerAccess";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { SingleQuestionDisplay } from "@/components/game/SingleQuestionDisplay";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { GameLogoutModal } from "@/components/modals/GameLogoutModal";
import { QuestionType } from "@/core/enum/questionType";
import { useEnvironment } from "@/providers/EnvironmentProvider";
//import { useGameProvider } from "@/providers/GameProvider";
import { usePlayerProvider } from "@/providers/PlayerProvider";
import { useCountdownPlayer } from "@/providers/PlayerProvider/hooks/useCountdownPlayer";
import { IChoice } from "@/types/model/Choice.model";
import { IQuestion } from "@/types/model/Question.model";

//import { useGameProvider } from "@/providers/GameProvider";
const multipleChoiceAnswers: IChoice[] = [
  { id: 1, title: "Direction générale de l'administration et de la fonction publique", isCorrect: true },
  { id: 2, title: "Délégation Générale de l'Agriculture Française Planifiée", isCorrect: false },
  { id: 3, title: "Direction générale des finances publiques", isCorrect: false },
  { id: 4, title: "Direction générale de l'aviation et des forces de protection publique", isCorrect: false },
  { id: 5, title: "Délégation Générale des Affaires Françaises du Pétrole", isCorrect: false },
  {
    id: 6,
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et fringilla sem, sit amet egestas purus. Sed ullamcorper faucibus cras amet..",
    isCorrect: false,
  },
  { id: 7, title: "Délégation Générale des Affaires Françaises du Pétrole .........", isCorrect: false },
  { id: 8, title: "Direction générale des forces publiques", isCorrect: false },
];
const answerBoleans: IChoice[] = [
  { id: 1, title: "Vrai", isCorrect: false },
  { id: 2, title: "Faux", isCorrect: true },
];

const questions: IQuestion[] = [
  {
    id: 0,
    type: QuestionType.MULTIPLE,
    orderNum: 0,
    title: "question type Multiple",
    time: 30,
    poll: false,
    scoreable: false,
    questionText: "Question 1",
    mediaFile: null,
    mediaType: null,
    completeMediaType: null,
    choices: multipleChoiceAnswers,
  },
  {
    id: 0,
    type: QuestionType.UNIQUE,
    orderNum: 0,
    title: "question type simple",
    time: 30,
    poll: false,
    scoreable: false,
    questionText: "Question 2",
    mediaFile: null,
    mediaType: null,
    completeMediaType: null,
    choices: multipleChoiceAnswers,
  },
  {
    id: 0,
    type: QuestionType.BOOLEAN,
    orderNum: 0,
    title: "question type V/F",
    time: 30,
    poll: false,
    scoreable: false,
    questionText: "Question 3",
    mediaFile: null,
    mediaType: null,
    completeMediaType: null,
    choices: answerBoleans,
  },
];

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
  const { hasAccess, setHasAccess, hasAccessQuiz, setHasAccessQuiz } = usePlayerProvider();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(QUIZ_STEPS_PLAYER.PLAYER_ACCESS);
  const environment = useEnvironment();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  //récupérer les questions du Quiz
  const { t } = useTranslation();

  const handleAccessQuiz = () => {
    setHasAccessQuiz(true);
    setCurrentStep(QUIZ_STEPS_PLAYER.BEFORE_QUESTION);
    startCountdown(parseInt(environment.transitionTime || "5"));
  };

  const moveToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentStep(QUIZ_STEPS_PLAYER.BEFORE_QUESTION);
      startCountdown(parseInt(environment.transitionTime || "5"));
    } else {
      setCurrentStep(QUIZ_STEPS_PLAYER.QUIZ_END);
    }
  };

  const handleAnswerTimerFinished = () => {
    moveToNextQuestion();
  };

  const handleLogoutModal = () => {
    if (!isFinished) {
      setIsModalOpen(true);
    }
  };

  const { count, startCountdown } = useCountdownPlayer({
    onComplete: handleStepComplete,
  });

  const handleLogout = () => {
    setCurrentStep(QUIZ_STEPS_PLAYER.PLAYER_ACCESS);
    setCurrentQuestionIndex(0);
    setHasAccess(false);
    setHasAccessQuiz(false);
    setIsFinished(false);
    setIsModalOpen(false);
  };

  function handleStepComplete() {
    switch (currentStep) {
      case QUIZ_STEPS_PLAYER.BEFORE_QUESTION:
        setCurrentStep(QUIZ_STEPS_PLAYER.COUNTDOWN);
        startCountdown(parseInt(environment.countdownPlayer || "3"));
        break;
      case QUIZ_STEPS_PLAYER.COUNTDOWN:
        setCurrentStep(QUIZ_STEPS_PLAYER.ANSWER_SELECTION);
        break;
    }
  }

  const renderCurrentContent = () => {
    const currentQuestion = questions[currentQuestionIndex];

    switch (currentStep) {
      case QUIZ_STEPS_PLAYER.PLAYER_ACCESS:
        return (
          <>
            {!hasAccess ? (
              <PlayerAccess isMobile={isMobile} setAccess={setHasAccess} />
            ) : (
              !hasAccessQuiz && (
                /*TODO et si le quiz est public */
                <PlayerPseudo isMobile={isMobile} setAccessQuiz={handleAccessQuiz} logout={handleLogoutModal} />
              )
            )}
          </>
        );
      case QUIZ_STEPS_PLAYER.BEFORE_QUESTION:
        return <BeforeEachQuestion handleLogout={handleLogoutModal} />;
      case QUIZ_STEPS_PLAYER.COUNTDOWN:
        return <CountdownPlayer isMobile={isMobile} count={count} />;
      case QUIZ_STEPS_PLAYER.QUESTION_DISPLAY:
        return <SingleQuestionDisplay handleLogout={handleLogoutModal} isMobile={isMobile} />;
      case QUIZ_STEPS_PLAYER.ANSWER_SELECTION:
        return (
          <AnswersDisplay
            question={currentQuestion}
            logout={handleLogoutModal}
            titleQuiz={"Quizz de culture générale"} /*TODO ADD title quiz */
            onTimerFinished={handleAnswerTimerFinished}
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
            padding: "10px",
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
