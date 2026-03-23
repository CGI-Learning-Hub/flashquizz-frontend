import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { WordCloudDisplay } from "@/components/WordCloudDisplay";
import { flashquizzWordCloudAnswers } from "@/core/consts/const";
import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";

import { formatPunctuation } from "../Slide/utils";
import { slideHeaderTitleStyle } from "./style";
import { SlidePreviewProps } from "./types";

export const SlidePreview: FC<SlidePreviewProps> = ({ question }) => {
  if (!question) {
    return null;
  }

  const isPresentationQuestion = question.type === QuestionType.PRESENTATION;
  const isWordCloud = question.type === QuestionType.WORD_CLOUD;
  const questionText = formatPunctuation(question.questionText);

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack direction="row" alignItems="center" spacing="1.4cqw">
        <QuestionIcon questionType={question.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
        <Typography fontSize="1.7cqw" color="secondary" sx={slideHeaderTitleStyle} noWrap>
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
        {isWordCloud ? (
          <WordCloudDisplay
            words={flashquizzWordCloudAnswers}
            cloudHeight={795}
            cloudWidth={1000}
            random={() => 0.4}
            palette={question.colorPalette ?? ColorPalette.PALETTE_1}
          />
        ) : (
          <>
            {questionText ? (
              <Typography fontSize={isPresentationQuestion ? "1.1cqw" : "2.3cqw"} whiteSpace="pre-line">
                {questionText}
              </Typography>
            ) : null}
            {question.mediaFile ? (
              <Stack
                justifyContent="center"
                alignItems="center"
                sx={{ width: "100%", maxHeight: "35cqw", objectFit: "contain", overflow: "hidden" }}>
                <FilePreview question={question} isIntoSlidePreview={true} />
              </Stack>
            ) : null}
          </>
        )}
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
          </Stack>
        </Box>
      ) : null}
    </Stack>
  );
};
