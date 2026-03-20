import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationEndSlide } from "@/components/slides/PresentationEndSlide";
import { PresentationLeaderboardSlide } from "@/components/slides/PresentationLeaderboardSlide";
import { PresentationResultsSlide } from "@/components/slides/PresentationResultsSlide";
import { IPresentationSlideProps } from "@/components/slides/PresentationSlide/types";
import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
import { Slide } from "@/components/slides/Slide";
import { GameStep } from "@/core/enum/gameStep";

export const presentationSlideMap: Record<GameStep, IPresentationSlideProps> = {
  [GameStep.PLAYER_ACCESS]: {
    component: <FirstSlide />,
  },
  [GameStep.WAITING]: {
    component: <FirstSlide />,
  },
  [GameStep.BEFORE_QUESTION]: {
    component: <PresentationWaitingSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
    },
  },
  [GameStep.COUNTDOWN]: {
    component: <PresentationStartSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: false,
    },
  },
  [GameStep.QUESTION_DISPLAY]: {
    component: <Slide />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: false,
      showQuestionProgress: true,
    },
  },
  [GameStep.ANSWER_SELECTION]: {
    component: <Slide showTimer />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: false,
      showQuestionProgress: true,
    },
  },
  [GameStep.DISPLAY_RESULTS]: {
    component: <PresentationResultsSlide />,
    header: {
      leftLabel: "questionTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
    },
  },
  [GameStep.DISPLAY_RANKING]: {
    component: <PresentationLeaderboardSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: true,
      titleI18nKey: "flashquizz.slide.presentation.leaderboard.title",
    },
  },
  [GameStep.QUIZ_ENDED]: {
    component: <PresentationEndSlide />,
    header: {
      leftLabel: "quizTitle",
      showPlayerCount: true,
      showQuestionProgress: false,
    },
  },
  [GameStep.STOPPED]: {
    component: null,
  },
};
