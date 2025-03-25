import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { EditSlidePresentation } from "@/components/slides/EditSlidePresentation";
import { EditSlideQuestion } from "@/components/slides/EditSlideQuestion";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { firstSlideStyle } from "./style";
import { SlideContainerProps } from "./types";

export const SlideContainer: FC<SlideContainerProps> = ({ title }) => {
  const { currentQuestion, showFirstSlide } = useCurrentSlideProvider();

  if (showFirstSlide) {
    return (
      <Box sx={firstSlideStyle}>
        <FirstSlide title={title} />
      </Box>
    );
  }

  switch (currentQuestion?.type) {
    case QUESTION_TYPE.PRESENTATION:
      return <EditSlidePresentation />;
    default:
      return <EditSlideQuestion />;
  }
};
