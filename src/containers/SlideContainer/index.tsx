import { FC } from "react";

import { FirstSlide } from "@/components/slides/FirstSlide";
import { SlidePresentation } from "@/components/slides/SlidePresentation";
import { SlideQuestion } from "@/components/slides/SlideQuestion";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { SlideContainerProps } from "./types";

export const SlideContainer: FC<SlideContainerProps> = ({ title }) => {
  const { currentQuestion, showFirstSlide } = useCurrentSlideProvider();

  if (showFirstSlide) {
    return <FirstSlide title={title} />;
  }

  switch (currentQuestion?.type) {
    case QUESTION_TYPE.PRESENTATION:
      return <SlidePresentation />;
    default:
      return <SlideQuestion />;
  }
};
