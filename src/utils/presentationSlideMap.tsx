import { Box } from "@mui/material";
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
import { IGame } from "@/types/model/IGame.model";
import { IQuestion } from "@/types/model/IQuestion.model";

interface ISlideMapProps {
  game: IGame | null;
  gameMembersSize: number;
  environment: IEnvironment;
  currentQuestion: IQuestion | null;
  handleTimerEnd: () => void;
  startQuiz?: () => void;
}

export const createPresentationSlideMap = ({
  game,
  gameMembersSize,
  environment,
  currentQuestion,
  handleTimerEnd,
  startQuiz,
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
      title="Le quiz va démarrer..."
      timerDuration={parseInt(environment.transitionTime)}
      handleEndTimer={handleTimerEnd}
    />
  ),
  [IQuizGameState.COUNTDOWN]: <PresentationStartSlide question={currentQuestion} />,
  [IQuizGameState.QUESTION_DISPLAY]: (
    <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
      <Slide question={currentQuestion} />
    </Box>
  ),
  [IQuizGameState.ANSWER_SELECTION]: (
    <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
      <Slide question={currentQuestion} />
    </Box>
  ),
  [IQuizGameState.SHOW_RESULTS]: <PresentationResultsSlide question={currentQuestion} />,
  [IQuizGameState.SHOW_RANKING]: <PresentationClassementSlide />,
  [IQuizGameState.QUIZ_END]: <PresentationEndSlide />,
});
