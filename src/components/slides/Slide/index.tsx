import { Box, Button, Typography, useTheme } from "@cgi-learning-hub/ui";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FC, useRef, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { QuestionType } from "@/core/enum/questionType";

import {
  PaperStyled,
  QuestionIconContainer,
  fileStyle,
  slideContentBoxStyle,
  slideHeaderBoxStyle,
  slideHeaderTitleStyle,
  slideQuestionBoxStyle,
} from "./style";
import { SlideProps } from "./types";
import { useTransformedSizes } from "./useTransformedSizes";

export const Slide: FC<SlideProps> = ({ question, currentQuestionInputs, isPreview = false }) => {
  const parentSlideRef = useRef<HTMLDivElement>(null);
  // ! TODO: changer en fonction de la question
  const [showTimer] = useState(true);
  const { t } = useTranslation();
  const theme = useTheme();

  const {
    slidePadding,
    titleFontSize,
    questionFontSize,
    questionIconSize,
    textFontSize,
    slideMinPadding,
    questionTextFontSize,
    scale,
    timerSize,
    timerStrokeWidth,
    timerFontSize,
  } = useTransformedSizes(parentSlideRef, isPreview);

  const isCurrentQuestion = currentQuestionInputs?.id === question.id;
  const isPresentationQuestion = question.type === QuestionType.PRESENTATION;

  const title = isCurrentQuestion ? currentQuestionInputs.title : question.title;
  const questionText = isCurrentQuestion ? currentQuestionInputs.questionText : question.questionText;

  return (
    <Box width="100%" height="100%" ref={parentSlideRef} position="absolute">
      <PaperStyled elevation={4} padding={slidePadding}>
        <Box sx={slideHeaderBoxStyle}>
          <QuestionIconContainer iconSize={questionIconSize}>
            <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
          </QuestionIconContainer>
          <Typography variant="h1" fontSize={titleFontSize} color="secondary" sx={slideHeaderTitleStyle} noWrap>
            {title.slice(0, 60)}
          </Typography>
        </Box>
        <Box sx={slideContentBoxStyle}>
          {!isPreview && !isPresentationQuestion && (
            <Typography
              fontSize={textFontSize * 0.8}
              position="absolute"
              top={slideMinPadding}
              left={slideMinPadding}
              textAlign="center"
              color="text.secondary">
              {t("flashquizz.game.questions.count", { questionsCount: 1, maxQuestions: 5 })}
            </Typography>
          )}
          <Box sx={slideQuestionBoxStyle} width={isPresentationQuestion ? "100%" : "80%"}>
            {questionText && (
              <Typography
                fontSize={isPresentationQuestion ? questionTextFontSize : questionFontSize}
                whiteSpace="pre-line">
                {questionText}
              </Typography>
            )}
            {question.mediaFile && (
              <Box sx={fileStyle}>
                <FilePreview question={question} isIntoSlidePreview={isPreview} />
              </Box>
            )}
            {!isPreview && !isPresentationQuestion && (
              <Typography fontSize={questionFontSize * 0.7} color="primary.main">
                {t("flashquizz.slide.presentation.responses", { nbResponses: 0, nbMaxResponses: 5 })}
              </Typography>
            )}
          </Box>
        </Box>
        {!isPresentationQuestion && (
          <>
            <Box
              position="absolute"
              top={slidePadding * 0.8}
              right={slidePadding * 0.8}
              width="8%"
              height="8%"
              zIndex={10}>
              <FlashQuizzLogo color="#FFFFFF" />
            </Box>
            {!isPreview && (
              <Box
                position="absolute"
                bottom={slidePadding * 0.5}
                right={slidePadding * 0.8}
                display="flex"
                flexDirection="column"
                alignItems="center"
                maxWidth="150px"
                justifyContent="center"
                gap={slidePadding * 0.03}
                zIndex={10}
                sx={{ transform: `scale(${Math.min(scale, 1.2)})` }}>
                {showTimer ? (
                  <CircleTimer
                    size={timerSize}
                    strokeWidth={timerStrokeWidth}
                    fontSize={timerFontSize}
                    duration={30}
                    onComplete={() => {}}
                    color={theme.palette.common.white as ColorFormat}
                    backgroundColor={"rgba(238, 240, 243, 0.31)" as ColorFormat}
                  />
                ) : (
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<KeyboardArrowRightIcon />}
                    sx={{
                      backgroundColor: "common.white",
                      color: "primary.main",
                    }}>
                    {t("flashquizz.slide.presentation.next")}
                  </Button>
                )}
                <Typography component="span" color="common.white" whiteSpace="nowrap">
                  {t("flashquizz.slide.presentation.code", { code: "123456" })}
                </Typography>
              </Box>
            )}
            <BackgroundSlide width="20%" />
          </>
        )}
      </PaperStyled>
    </Box>
  );
};
