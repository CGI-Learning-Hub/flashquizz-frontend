import { Box } from "@mui/material";
import { TFunction } from "i18next";
import { ReactNode } from "react";

import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationClassementSlide } from "@/components/slides/PresentationClassementSlide";
import { PresentationEndSlide } from "@/components/slides/PresentationEndSlide";
import { PresentationResultsSlide } from "@/components/slides/PresentationResultsSlide";
import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
import { Slide } from "@/components/slides/Slide";
import { IQuizGameState } from "@/core/enum/gameState";
import { IEnvironment } from "@/providers/EnvironmentProvider/types";
import { IChoiceCount } from "@/types/model/IChoiceCount";
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IRank } from "@/types/model/IRank.model";

interface ISlideMapProps {
  game: IGame | null;
  gameMembersSize: number;
  environment: IEnvironment;
  currentQuestion: IQuestion | null;
  startQuiz?: () => void;
  showRanking: () => void;
  showResults?: () => void;
  showNextQuestion: () => void;
  allAnswersSize?: number;
  allPlayersSize?: number;
  allResults: IChoiceCount[] | null;
  maxQuestionSize?: number;
  rankingList: IRank[] | null;
  isFirstRanking?: boolean;
  t: TFunction;
}

export const createPresentationSlideMap = ({
  game,
  gameMembersSize,
  environment,
  currentQuestion,
  startQuiz,
  showResults,
  showRanking,
  showNextQuestion,
  allAnswersSize,
  allPlayersSize,
  allResults,
  maxQuestionSize,
  rankingList,
  isFirstRanking = false,
  t,
}: ISlideMapProps): Record<IQuizGameState, ReactNode> => ({
  [IQuizGameState.PLAYER_ACCESS]: (
    <FirstSlide
      title={game?.quizz.title}
      isPresentation
      code={game?.code}
      gameMembersSize={gameMembersSize}
      handleClick={startQuiz}
    />
  ),
  [IQuizGameState.WAITING]: (
    <FirstSlide
      title={game?.quizz.title}
      isPresentation
      code={game?.code}
      gameMembersSize={gameMembersSize}
      handleClick={startQuiz}
    />
  ),
  [IQuizGameState.BEFORE_QUESTION]: (
    <PresentationWaitingSlide
      title={
        currentQuestion?.orderNum === 1
          ? t("flashquizz.game.presentation.quizz.start")
          : t("flashquizz.game.players.second.message.to.wait.next.question")
      }
      timerDuration={parseInt(environment.transitionTime)}
      gameMembersSize={gameMembersSize}
      game={game}
      currentQuestionNumber={currentQuestion?.orderNum}
      maxQuestionSize={maxQuestionSize}
    />
  ),
  [IQuizGameState.COUNTDOWN]: (
    <PresentationStartSlide
      question={currentQuestion}
      maxQuestionSize={maxQuestionSize}
      gameMembersSize={gameMembersSize}
      quizzTitle={game?.quizz.title}
    />
  ),
  [IQuizGameState.QUESTION_DISPLAY]: (
    <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
      <Slide
        code={game?.code}
        question={currentQuestion}
        allAnswersSize={allAnswersSize}
        allPlayersSize={allPlayersSize}
        currentQuestionNumber={currentQuestion?.orderNum}
        maxQuestionSize={maxQuestionSize}
        showNextQuestion={showNextQuestion}
      />
    </Box>
  ),
  [IQuizGameState.ANSWER_SELECTION]: (
    <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
      <Slide
        code={game?.code}
        question={currentQuestion}
        showTimer
        showResults={showResults}
        allAnswersSize={allAnswersSize}
        allPlayersSize={allPlayersSize}
        currentQuestionNumber={currentQuestion?.orderNum}
        maxQuestionSize={maxQuestionSize}
        showNextQuestion={showNextQuestion}
      />
    </Box>
  ),
  [IQuizGameState.DISPLAY_RESULTS]: (
    <PresentationResultsSlide
      quizz={game?.quizz}
      question={currentQuestion}
      allResults={allResults}
      gameMembersSize={gameMembersSize}
      currentQuestionNumber={currentQuestion?.orderNum}
      maxQuestionSize={maxQuestionSize}
      allAnswersSize={allAnswersSize}
      showRanking={showRanking}
      showNextQuestion={showNextQuestion}
    />
  ),
  [IQuizGameState.DISPLAY_RANKING]: (
    <PresentationClassementSlide
      quizz={game?.quizz}
      game={game}
      rankingList={rankingList}
      currentQuestionNumber={currentQuestion?.orderNum}
      maxQuestionSize={maxQuestionSize}
      gameMembersSize={gameMembersSize}
      showNextQuestion={showNextQuestion}
      isFirstRanking={isFirstRanking}
    />
  ),
  [IQuizGameState.QUIZ_ENDED]: (
    <PresentationEndSlide
      showRanking={showRanking}
      gameMembersSize={gameMembersSize}
      game={game}
      rankingList={rankingList}
    />
  ),
  [IQuizGameState.STOPPED]: <Box></Box>,
});
