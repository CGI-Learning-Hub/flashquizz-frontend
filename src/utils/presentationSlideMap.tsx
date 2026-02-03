import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationClassementSlide } from "@/components/slides/PresentationClassementSlide";
import { PresentationEndSlide } from "@/components/slides/PresentationEndSlide";
import { PresentationResultsSlide } from "@/components/slides/PresentationResultsSlide";
import { IPresentationSlideProps } from "@/components/slides/PresentationSlide/types";
import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
import { Slide } from "@/components/slides/Slide";
import { IQuizGameState } from "@/core/enum/gameState";

export const presentationSlideMap: Record<IQuizGameState, IPresentationSlideProps> = {
  [IQuizGameState.PLAYER_ACCESS]: {
    component: <FirstSlide />,
  },
  [IQuizGameState.WAITING]: {
    component: <FirstSlide />,
  },
  [IQuizGameState.BEFORE_QUESTION]: {
    component: <PresentationWaitingSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
    },
  },
  [IQuizGameState.COUNTDOWN]: {
    component: <PresentationStartSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: false,
    },
  },
  [IQuizGameState.QUESTION_DISPLAY]: {
    component: <Slide />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: false,
      showQuestionProgress: true,
    },
  },
  [IQuizGameState.ANSWER_SELECTION]: {
    component: <Slide showTimer />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
    },
  },
  [IQuizGameState.DISPLAY_RESULTS]: {
    component: <PresentationResultsSlide />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
    },
  },
  [IQuizGameState.DISPLAY_RANKING]: {
    component: <PresentationClassementSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
      titleI18nKey: "flashquizz.slide.presentation.classement.title",
    },
  },
  [IQuizGameState.QUIZ_ENDED]: {
    component: <PresentationEndSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: false,
    },
  },
  [IQuizGameState.STOPPED]: {
    component: null,
  },
};
