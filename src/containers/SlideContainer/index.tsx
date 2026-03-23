import { Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { EditSlidePresentation } from "@/components/slides/EditSlidePresentation";
import { EditSlideQuestion } from "@/components/slides/EditSlideQuestion";
import { EditSlideWordCloud } from "@/components/slides/EditSlideWordCloud";
import { FirstSlidePreview } from "@/components/slides/FirstSlidePreview";
import { QuestionType } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlideContainerProvider } from "@/providers/SlideContainerProvider";

import { ISlideContainerProps } from "./types";

export const SlideContainer: FC<ISlideContainerProps> = ({ title }) => {
  const { currentQuestion } = useCurrentSlideProvider();

  if (!currentQuestion) {
    return (
      <SlideContainerProvider aspectRatio={16 / 9} alignItems="flex-start">
        <Paper
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            padding: "2.7cqw",
            boxSizing: "border-box",
            width: "100%",
            height: "100%",
          }}>
          <FirstSlidePreview title={title} />
        </Paper>
      </SlideContainerProvider>
    );
  }

  if (currentQuestion.type === QuestionType.PRESENTATION) {
    return <EditSlidePresentation question={currentQuestion} />;
  }
  if (currentQuestion.type === QuestionType.WORD_CLOUD) {
    return <EditSlideWordCloud question={currentQuestion} />;
  }
  return <EditSlideQuestion question={currentQuestion} />;
};
