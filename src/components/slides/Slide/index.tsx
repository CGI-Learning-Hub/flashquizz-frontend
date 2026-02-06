import { Box, Button, Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FC } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FilePreview } from "@/components/FilePreview";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";
import { useSlideContainer } from "@/providers/SlideContainerProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { showNextQuestionMessage } from "@/utils/websocketMessages/showNextQuestionMessage";
import { showRankingMessage } from "@/utils/websocketMessages/showRankingMessage";

import { StyledButton } from "./style";
import { SlideProps } from "./types";
import { formatPunctuation } from "./utils";

export const Slide: FC<SlideProps> = ({ showTimer = false }) => {
  const { t } = useTranslation();
  const { allAnswersSize, allPlayersSize, currentQuestion, game } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const theme = useTheme();
  const { cqwToPx } = useSlideContainer();

  const handleClickLeaderboard = () => {
    sendMessage(showRankingMessage);
  };

  const handleClickNext = () => {
    sendMessage(showNextQuestionMessage);
  };

  if (!currentQuestion) {
    return null;
  }

  const isPresentationQuestion = currentQuestion.type === QuestionType.PRESENTATION;
  const questionText = formatPunctuation(currentQuestion.questionText);

  return (
    <Stack sx={{ height: "100%" }}>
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
      </Stack>
      {!isPresentationQuestion ? (
        <Box sx={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "22cqw" }}>
          <BackgroundSlide width="100%" style={{ borderRadius: "0 4px 4px 0" }} />
          <Stack
            justifyContent="space-between"
            alignItems="flex-end"
            sx={{ position: "relative", height: "100%", padding: "2.3cqw 2.7cqw" }}>
            <Box sx={{ flexShrink: 0 }}>
              <FlashQuizzLogo width="4.3cqw" color="#FFFFFF" />
            </Box>
            <Stack alignItems="center" spacing="1.3cqw">
              {showTimer ? (
                currentQuestion.time !== -1 ? (
                  <CircleTimer
                    questionId={currentQuestion.id}
                    size={cqwToPx(6)}
                    strokeWidth={cqwToPx(0.3)}
                    fontSize="1.9cqw"
                    defaultDuration={currentQuestion.time}
                    color={theme.palette.common.white as ColorFormat}
                    backgroundColor={"rgba(238, 240, 243, 0.31)" as ColorFormat}
                  />
                ) : (
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<KeyboardArrowRightIcon />}
                    onClick={handleClickLeaderboard}
                    sx={{
                      backgroundColor: "common.white",
                      color: "primary.main",
                    }}>
                    {t("flashquizz.slide.presentation.next")}
                  </Button>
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
