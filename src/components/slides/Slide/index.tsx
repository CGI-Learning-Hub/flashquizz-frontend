import { Box, Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FilePreview } from "@/components/FilePreview";
import { QuestionTimer } from "@/components/QuestionTimer";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { WordCloudDisplay } from "@/components/WordCloudDisplay";
import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";
import { seededRandom } from "@/core/utils";
import { useGame } from "@/providers/GameProvider";
import { WebSocketMessageType } from "@/providers/GameProvider/types";
import { useSlideContainer } from "@/providers/SlideContainerProvider";

import { StyledButton, fileSlideWrapperStyle } from "./style";
import { SlideProps } from "./types";
import { formatPunctuation } from "./utils";

export const Slide: FC<SlideProps> = ({ showTimer = false }) => {
  const { t } = useTranslation();
  const { allAnswersSize, allPlayersSize, currentQuestion, game, sendWsMessage, wordCloudAnswers } = useGame();
  const theme = useTheme();
  const { cqwToPx } = useSlideContainer();

  const isPresentationQuestion = currentQuestion?.type === QuestionType.PRESENTATION;
  const isWordCloudQuestion = currentQuestion?.type === QuestionType.WORD_CLOUD;

  const handleClickNext = () => {
    sendWsMessage({
      type:
        isPresentationQuestion || isWordCloudQuestion
          ? WebSocketMessageType.NEXT_QUESTION
          : WebSocketMessageType.START_RESULTS,
    });
  };

  if (!currentQuestion) {
    return null;
  }

  const questionText = formatPunctuation(currentQuestion.questionText);
  const random = seededRandom(currentQuestion.id);

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack
        flex={1}
        justifyContent="center"
        alignItems="center"
        alignSelf="center"
        spacing="2.5cqw"
        sx={{ width: isPresentationQuestion || isWordCloudQuestion ? "100%" : "70%" }}>
        {isWordCloudQuestion ? (
          <Stack direction="row" sx={{ width: "100%", height: "100%", gap: "1cqw" }}>
            {currentQuestion.mediaFile && (
              <Box sx={fileSlideWrapperStyle}>
                <FilePreview question={currentQuestion} isIntoSlidePreview={false} />
              </Box>
            )}
            <Box sx={{ flex: 1, minWidth: 0, display: "flex", justifyContent: "center" }}>
              <WordCloudDisplay
                words={Object.entries(wordCloudAnswers ?? {}).map(([text, value]) => ({ text, value }))}
                palette={currentQuestion.colorPalette ?? ColorPalette.PALETTE_1}
                random={random}
                padding={3}
              />
            </Box>
          </Stack>
        ) : (
          <>
            {questionText ? (
              <Typography fontSize={isPresentationQuestion ? "1.6cqw" : "2.3cqw"} whiteSpace="pre-line">
                {questionText}
              </Typography>
            ) : null}
            {currentQuestion.mediaFile ? (
              <Stack
                justifyContent="center"
                alignItems="center"
                sx={{ width: "100%", maxHeight: "22cqw", objectFit: "contain", overflow: "hidden" }}>
                <FilePreview question={currentQuestion} isIntoSlidePreview={false} />
              </Stack>
            ) : null}
            {!isPresentationQuestion ? (
              <Typography fontSize="1.7cqw" color="primary.main">
                {t("flashquizz.slide.presentation.responses", {
                  nbResponses: allAnswersSize,
                  nbMaxResponses: allPlayersSize,
                })}
              </Typography>
            ) : null}
          </>
        )}
      </Stack>
      {!isPresentationQuestion ? (
        <Box sx={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "22cqw" }}>
          {!isWordCloudQuestion && <BackgroundSlide width="100%" style={{ borderRadius: "0 4px 4px 0" }} />}
          <Stack
            justifyContent="space-between"
            alignItems="flex-end"
            sx={{ position: "relative", height: "100%", padding: "2.3cqw 2.7cqw" }}>
            <Box sx={{ flexShrink: 0 }}>
              <FlashQuizzLogo width="7cqw" color="#FFFFFF" />
            </Box>
            <Stack alignItems="center" spacing="1.3cqw">
              {showTimer ? (
                currentQuestion.time > 0 ? (
                  <QuestionTimer
                    question={currentQuestion}
                    size={cqwToPx(6)}
                    strokeWidth={cqwToPx(0.3)}
                    fontSize="1.9cqw"
                    color={theme.palette.common.white}
                    trailColor="rgba(238, 240, 243, 0.31)"
                  />
                ) : (
                  <StyledButton
                    variant="contained"
                    color="primary"
                    startIcon={<KeyboardArrowRightIcon />}
                    onClick={handleClickNext}
                    sx={{
                      backgroundColor: "common.white",
                      color: "primary.main",
                    }}>
                    {t("flashquizz.slide.presentation.next")}
                  </StyledButton>
                )
              ) : null}
              <Typography component="span" fontSize="1.7cqw" color="common.white" whiteSpace="nowrap">
                {t("flashquizz.slide.presentation.code", { code: game?.code })}
              </Typography>
            </Stack>
          </Stack>
        </Box>
      ) : (
        <StyledButton variant="contained" color="primary" onClick={handleClickNext} sx={{ alignSelf: "flex-end" }}>
          {t("flashquizz.game.next")}
        </StyledButton>
      )}
    </Stack>
  );
};
