import { Box, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

//import { AnswersDisplay } from "@/components/Game/AnswersDisplay";
//import { CountDownView } from "@/components/Game/CountDownView";
//import { BeforeEachQuestion } from "@/components/Game/BeforeEachQuestion";
import { PlayerAccess } from "@/components/Game/PlayerAccess";
import { PlayerPseudo } from "@/components/Game/PlayerPseudo";
//import { SingleQuestionDisplay } from "@/components/Game/SingleQuestionDisplay";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { usePlayerProvider } from "@/providers/PlayerProvider";

//import { useGameProvider } from "@/providers/GameProvider";

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery("(max-width: 430px)");
  const { hasAccess, setHasAccess, hasAccessQuiz, setHasAccessQuiz } = usePlayerProvider();
  //const {isStarted} = useGameProvider();
  //const [isNextQuestion, setIsNextQuestion] = useState<boolean>(false);
  //const [showAnswers, setShowAnswers] = useState<boolean>(false);
  const [isFinishedQuiz] = useState<boolean>(true);
  //récupérer les questions du Quiz
  const { t } = useTranslation();
  const handleLogout = () => {
    setHasAccess(false);
    setHasAccessQuiz(false);
  };
  /*const handleCompleteCountdown = () => {
    setIsNextQuestion(true);
  };

  const handleCompleteReadQuestion = () => {
    setShowAnswers(true);
  };*/

  return (
    <>
      {!hasAccess ? (
        <PlayerAccess isMobile={isMobile} setAccess={setHasAccess} />
      ) : (
        !hasAccessQuiz && (
          /*TODO et si le quiz est public*/ <PlayerPseudo
            isMobile={isMobile}
            setAccessQuiz={setHasAccessQuiz}
            logout={handleLogout}
          />
        )
      )}
      {/*TODO si le quizz est non public rediriger vers l'authentification*/
      /*Le quiz a démaré et on parcourt les questions 
      hasAccessQuiz && isStarted && questions.map => vers un autre composant <BeforeEachQuestion handleLogout={handleLogout} />
       à afficher si la question n'est pas une présentation et que le quizz à démarrer*/}
      {/*!isNextQuestion ? (
        en même temps que PresentationStartSlide <CountDownView
          isMobile={isMobile}
          handleCompleteCountdown={handleCompleteCountdown}
        />
      ) :
      !showAnswers ? (
        <SingleQuestionDisplay
          handleLogout={handleLogout}
          onComplete={handleCompleteReadQuestion}
          isMobile={isMobile}
        />
      ) : (
        <AnswersDisplay logout={handleLogout} titleQuiz={"Quizz de culture générale"}  TODO ADD title quiz />
      )*/}
      {isFinishedQuiz && (
        <HeaderPlayer handleLogout={handleLogout}>
          <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" flex="1">
            <Typography fontSize="2.8rem" textAlign="center">
              {t("flashquizz.game.players.finished.quiz")}
            </Typography>
            <Typography fontStyle="italic">{t("flashquizz.game.players.finished.quiz.exit")}</Typography>
          </Box>
        </HeaderPlayer>
      )}
    </>
  );
};
