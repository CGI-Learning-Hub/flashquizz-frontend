import { Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { FirstSlidePreview } from "@/features/quiz/components/FirstSlidePreview";
import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { QuestionType } from "@/shared/enums/questionType";
import { SlideContainerProvider } from "@/shared/providers/SlideContainerProvider";

import { EditSlidePresentation } from "./EditSlidePresentation";
import { EditSlideQuestion } from "./EditSlideQuestion";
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
          <FirstSlidePreview title={title} />
        </Paper>
      </SlideContainerProvider>
    );
  }

  if (currentQuestion.type === QuestionType.PRESENTATION) {
    return <EditSlidePresentation question={currentQuestion} />;
  }
  return <EditSlideQuestion question={currentQuestion} />;
};
