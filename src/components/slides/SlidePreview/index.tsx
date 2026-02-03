import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { QuestionType } from "@/core/enum/questionType";

import { formatPunctuation } from "../Slide/utils";
import { StyledButton, slideHeaderTitleStyle } from "./style";
import { SlidePreviewProps } from "./types";

export const SlidePreview: FC<SlidePreviewProps> = ({ question }) => {
  const { t } = useTranslation();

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
            <FilePreview question={question} isIntoSlidePreview={true} />
          </Stack>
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
          </Stack>
        </Box>
      ) : (
        <StyledButton variant="contained" color="primary">
          {t("flashquizz.game.next")}
        </StyledButton>
      )}
    </Stack>
  );
};
