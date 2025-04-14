import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC, useRef } from "react";

import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { PaperStyled, QuestionIconContainer, fileStyle } from "./style";
import { SlideProps } from "./types";
import { useTransformedSizes } from "./useTransformedSizes";

export const Slide: FC<SlideProps> = ({ question, isPreview = false }) => {
  const parentSlideRef = useRef<HTMLDivElement>(null);

  const { slidePadding, titleFontSize, questionFontSize, questionIconSize } = useTransformedSizes(
    parentSlideRef,
    isPreview,
  );

  const { currentQuestionInputs } = useCurrentSlideProvider();
  const isCurrentQuestion = currentQuestionInputs?.id === question.id;

  const title = isCurrentQuestion ? currentQuestionInputs.title : question.title;
  const questionText = isCurrentQuestion ? currentQuestionInputs.questionText : question.questionText;

  return (
    <Box width="100%" height="100%" ref={parentSlideRef} position="absolute">
      <PaperStyled elevation={4} padding={slidePadding}>
        <Box display="flex" gap="2%" flexDirection="row" alignItems="center" height="fit-content">
          <QuestionIconContainer iconSize={questionIconSize}>
            <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
          </QuestionIconContainer>
          <Typography variant="h1" fontSize={titleFontSize} color="secondary">
            {title}
          </Typography>
          {/* <Box width="40px" height="40px" position="absolute" right="0" bottom="0" zIndex={1}>
            <CircleTimer
              size={timerSize}
              strokeWidth={timerStrokeWidth}
              fontSize={timerFontSize}
              duration={question.time}
              onComplete={() => {}}
            />
          </Box> */}
        </Box>
        <Box width="100%" height="80%" display="flex" justifyContent="center" flex="1">
          <Box
            display="flex"
            flexDirection="column"
            alignContent="center"
            alignItems="center"
            justifyContent="space-evenly"
            width="80%"
            height="100%">
            {questionText && <Typography fontSize={questionFontSize}>{questionText}</Typography>}
            {question.mediaFile && (
              <Box sx={fileStyle}>
                <FilePreview question={question} isIntoSlidePreview />
              </Box>
            )}
          </Box>
        </Box>
        <BackgroundSlide width="20%" />
      </PaperStyled>
    </Box>
  );
};
