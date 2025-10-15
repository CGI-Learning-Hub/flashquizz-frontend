import { Box, Button, Typography, useTheme } from "@cgi-learning-hub/ui";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FC } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { QuestionType } from "@/core/enum/questionType";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import {
  HeaderWrapper,
  PaperStyled,
  QuestionIconContainer,
  ScaledButtonContainer,
  fileStyle,
  slideContentBoxStyle,
  slideHeaderTitleStyle,
  slideQuestionBoxStyle,
} from "./style";
import { SlideProps } from "./types";
import { formatPunctuation } from "./utils";

export const Slide: FC<SlideProps> = ({
  code,
  question,
  currentQuestionInputs,
  showTimer = false,
  isPreview = false,
  showResults = () => {},
  showNextQuestion = () => {},
  allAnswersSize = 0,
  allPlayersSize = 0,
  maxQuestionSize = 0,
  currentQuestionNumber = 0,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const {
    slideMaxPadding,
    titleFontSize,
    questionFontSize,
    questionIconSize,
    textFontSize,
    slideMinPadding,
    questionTextFontSize,
    scale,
    timerSlideSize,
    timerSlideStrokeWidth,
    timerSlideFontSize,
    imageHeight,
  } = useSlideSize();

  if (!question) {
    return null;
  }

  const isCurrentQuestion = currentQuestionInputs?.id === question.id;
  const isPresentationQuestion = question.type === QuestionType.PRESENTATION;

  const title = isCurrentQuestion ? currentQuestionInputs.title : question.title;
  const rawQuestionText = isCurrentQuestion ? currentQuestionInputs.questionText : question.questionText;
  const questionText = formatPunctuation(rawQuestionText);

  return (
    <Box width="100%" height="100%" position="absolute">
      <PaperStyled elevation={4} padding={slideMaxPadding}>
        <HeaderWrapper gap={slideMinPadding}>
          <QuestionIconContainer iconSize={questionIconSize}>
            <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
          </QuestionIconContainer>
          <Typography variant="h1" fontSize={titleFontSize} color="secondary" sx={slideHeaderTitleStyle} noWrap>
            {title}
          </Typography>
        </HeaderWrapper>
        <Box sx={slideContentBoxStyle}>
          {!isPreview && !isPresentationQuestion && (
            <Typography
              fontSize={textFontSize * 0.8}
              position="absolute"
              top={-3 * slideMinPadding}
              left={slideMinPadding}
              textAlign="center"
              color="text.secondary">
              {t("flashquizz.game.questions.count", {
                questionsCount: currentQuestionNumber,
                maxQuestions: maxQuestionSize,
              })}
            </Typography>
          )}
          <Box sx={slideQuestionBoxStyle} width={isPresentationQuestion ? "100%" : "70%"} alignItems="center">
            {questionText && (
              <Typography
                fontSize={isPresentationQuestion ? questionTextFontSize : questionFontSize}
                whiteSpace="pre-line">
                {questionText}
              </Typography>
            )}
            {question.mediaFile && (
              <Box sx={{ ...fileStyle, height: imageHeight }}>
                <FilePreview question={question} isIntoSlidePreview={isPreview} />
              </Box>
            )}
            {!isPreview && !isPresentationQuestion && (
              <Typography fontSize={questionFontSize * 0.7} color="primary.main">
                {t("flashquizz.slide.presentation.responses", {
                  nbResponses: allAnswersSize,
                  nbMaxResponses: allPlayersSize,
                })}
              </Typography>
            )}
          </Box>
        </Box>
        {!isPresentationQuestion ? (
          <>
            <Box
              position="absolute"
              top={slideMaxPadding * 0.8}
              right={slideMinPadding * 2}
              width="8%"
              height="8%"
              zIndex={10}>
              <FlashQuizzLogo color="#FFFFFF" />
            </Box>
            {!isPreview && (
              <Box
                position="absolute"
                bottom={slideMaxPadding * 0.5}
                right={slideMaxPadding}
                display="flex"
                flexDirection="column"
                alignItems="center"
                maxWidth="150px"
                justifyContent="center"
                gap={slideMaxPadding * 0.03}
                zIndex={10}
                sx={{ transform: `scale(${Math.min(scale, 1.2)})` }}>
                {showTimer ? (
                  question.time !== -1 ? (
                    <CircleTimer
                      questionId={question.id}
                      size={timerSlideSize}
                      strokeWidth={timerSlideStrokeWidth}
                      fontSize={timerSlideFontSize}
                      defaultDuration={question.time}
                      color={theme.palette.common.white as ColorFormat}
                      backgroundColor={"rgba(238, 240, 243, 0.31)" as ColorFormat}
                    />
                  ) : (
                    <Button
                      onClick={showResults}
                      variant="contained"
                      color="primary"
                      startIcon={<KeyboardArrowRightIcon />}
                      sx={{
                        backgroundColor: "common.white",
                        color: "primary.main",
                      }}>
                      {t("flashquizz.slide.presentation.next")}
                    </Button>
                  )
                ) : null}
                <Typography component="span" color="common.white" whiteSpace="nowrap">
                  {t("flashquizz.slide.presentation.code", { code: code ?? "123456" })}
                </Typography>
              </Box>
            )}
            <BackgroundSlide width="20%" />
          </>
        ) : (
          <ScaledButtonContainer padding={slideMaxPadding} scale={scale}>
            <Button variant="contained" color="primary" onClick={showNextQuestion}>
              {t("flashquizz.game.next")}
            </Button>
          </ScaledButtonContainer>
        )}
      </PaperStyled>
    </Box>
  );
};
