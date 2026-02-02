import { Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { EditSlidePresentation } from "@/components/slides/EditSlidePresentation";
import { EditSlideQuestion } from "@/components/slides/EditSlideQuestion";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { QuestionType } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlideContainerProvider } from "@/providers/SlideContainerProvider";

import { ISlideContainerProps } from "./types";

export const SlideContainer: FC<ISlideContainerProps> = ({ title }) => {
  const { currentQuestion } = useCurrentSlideProvider();

  if (!currentQuestion) {
    return (
      <SlideContainerProvider aspectRatio={16 / 9}>
        <Paper
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            padding: "2.3cqw 2.7cqw",
            boxSizing: "border-box",
            width: "100%",
            height: "100%",
          }}>
          <FirstSlide title={title} />
        </Paper>
      </SlideContainerProvider>
    );
  }

  if (currentQuestion.type === QuestionType.PRESENTATION) {
    return <EditSlidePresentation question={currentQuestion} />;
  }
  return <EditSlideQuestion question={currentQuestion} />;
};
