import { FirstSlide } from "@/features/present/components/FirstSlide";
import { IPresentationSlideProps } from "@/features/present/components/GamePresentationView/PresentationSlide/types";
import { PresentationEndSlide } from "@/features/present/components/PresentationEndSlide";
import { PresentationLeaderboardSlide } from "@/features/present/components/PresentationLeaderboardSlide";
import { PresentationResultsSlide } from "@/features/present/components/PresentationResultsSlide";
import { PresentationStartSlide } from "@/features/present/components/PresentationStartSlide";
import { PresentationWaitingSlide } from "@/features/present/components/PresentationWaitingSlide";
import { Slide } from "@/features/present/components/Slide";
import { GameStep } from "@/shared/enums/gameStep";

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
      showPlayerCount: true,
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
