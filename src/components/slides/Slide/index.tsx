import { Box, Button, Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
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
import { useSlideContainer } from "@/providers/SlideContainerProvider";

import { StyledButton, slideHeaderTitleStyle } from "./style";
import { SlideProps } from "./types";
import { formatPunctuation } from "./utils";

export const Slide: FC<SlideProps> = ({
  code,
  question,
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
  const { cqwToPx } = useSlideContainer();

  if (!question) {
    return null;
  }

  const isPresentationQuestion = question.type === QuestionType.PRESENTATION;
  const questionText = formatPunctuation(question.questionText);

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack direction="row" alignItems="center" spacing="1.4cqw">
        <QuestionIcon questionType={question.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
        <Typography variant="h1" fontSize="1.7cqw" color="secondary" sx={slideHeaderTitleStyle} noWrap>
          {question.title}
        </Typography>
      </Stack>
      {!isPreview && !isPresentationQuestion ? (
        <Typography fontSize="1.4cqw" color="text.secondary" sx={{ marginTop: "1.5cqw" }}>
          {t("flashquizz.game.questions.count", {
            questionsCount: currentQuestionNumber,
            maxQuestions: maxQuestionSize,
          })}
        </Typography>
      ) : null}
      <Stack
        flex={1}
        justifyContent="center"
        alignItems="center"
        alignSelf="center"
        spacing="2.5cqw"
        sx={{ width: isPresentationQuestion ? "100%" : "70%" }}>
        {questionText ? (
          <Typography fontSize={isPresentationQuestion ? "1.1cqw" : "2.3cqw"} whiteSpace="pre-line">
            {questionText}
          </Typography>
        ) : null}
        {question.mediaFile ? (
          <Stack
            justifyContent="center"
            alignItems="center"
            sx={{ width: "100%", maxHeight: "22cqw", objectFit: "contain", overflow: "hidden" }}>
            <FilePreview question={question} isIntoSlidePreview={isPreview} />
          </Stack>
        ) : null}
        {!isPreview && !isPresentationQuestion ? (
          <Typography fontSize="1.7cqw" color="primary.main">
            {t("flashquizz.slide.presentation.responses", {
              nbResponses: allAnswersSize,
              nbMaxResponses: allPlayersSize,
            })}
          </Typography>
        ) : null}
      </Stack>
      {!isPresentationQuestion ? (
        <Box sx={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "22cqw" }}>
          <BackgroundSlide width="100%" />
          <Stack
            justifyContent="space-between"
            alignItems="flex-end"
            sx={{ position: "relative", height: "100%", padding: "2.3cqw 2.7cqw" }}>
            <Box sx={{ flexShrink: 0 }}>
              <FlashQuizzLogo width="4.3cqw" color="#FFFFFF" />
            </Box>
            {!isPreview ? (
              <Stack alignItems="center" spacing="1.3cqw">
                {showTimer ? (
                  question.time !== -1 ? (
                    <CircleTimer
                      questionId={question.id}
                      size={cqwToPx(6)}
                      strokeWidth={cqwToPx(0.3)}
                      fontSize="1.9cqw"
                      defaultDuration={question.time}
                      color={theme.palette.common.white as ColorFormat}
                      backgroundColor={"rgba(238, 240, 243, 0.31)" as ColorFormat}
                    />
                  ) : (
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<KeyboardArrowRightIcon />}
                      onClick={showResults}
                      sx={{
                        backgroundColor: "common.white",
                        color: "primary.main",
                      }}>
                      {t("flashquizz.slide.presentation.next")}
                    </Button>
                  )
                ) : null}
                <Typography component="span" fontSize="1.7cqw" color="common.white" whiteSpace="nowrap">
                  {t("flashquizz.slide.presentation.code", { code: code ?? "123456" })}
                </Typography>
              </Stack>
            ) : null}
          </Stack>
        </Box>
      ) : (
        <StyledButton variant="contained" color="primary" onClick={showNextQuestion}>
          {t("flashquizz.game.next")}
        </StyledButton>
      )}
    </Stack>
  );
};
