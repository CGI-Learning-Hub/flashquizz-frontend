import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { EditSlidePresentation } from "@/components/slides/EditSlidePresentation";
import { EditSlideQuestion } from "@/components/slides/EditSlideQuestion";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { QuestionType } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { firstSlideStyle } from "./style";
import { ISlideContainerProps } from "./types";

export const SlideContainer: FC<ISlideContainerProps> = ({ title }) => {
  const { currentQuestion } = useCurrentSlideProvider();

  if (!currentQuestion) {
    return (
      <Box sx={firstSlideStyle}>
        <FirstSlide title={title} />
      </Box>
    );
  }

  if (currentQuestion.type === QuestionType.PRESENTATION) {
    return <EditSlidePresentation question={currentQuestion} />;
  }
  return <EditSlideQuestion question={currentQuestion} />;
};
