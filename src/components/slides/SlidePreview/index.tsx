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
import {
  backgroundSlideBoxStyle,
  backgroundSlideInnerStackStyle,
  mediaFileStackStyle,
  slideHeaderTitleStyle,
  wordCloudNoMediaBoxStyle,
  wordCloudNoMediaContainerStyle,
  wordCloudWithMediaContainerStyle,
  wordCloudWithMediaImageBoxStyle,
  wordCloudWithMediaLeftPanelStyle,
  wordCloudWithMediaRightPanelStyle,
} from "./style";
import { SlidePreviewProps } from "./types";

export const SlidePreview: FC<SlidePreviewProps> = ({ question }) => {
  if (!question) {
    return null;
  }

  const isPresentationQuestion = question.type === QuestionType.PRESENTATION;
  const isWordCloudQuestion = question.type === QuestionType.WORD_CLOUD;
  const questionText = formatPunctuation(question.questionText);
  const hasMedia = !!question.mediaFile;

  const renderWordCloud = () => (
    <WordCloudDisplay
      words={flashquizzWordCloudAnswers}
      cloudHeight={hasMedia ? 1192 : 795}
      cloudWidth={hasMedia ? 1500 : 1000}
      random={() => 0.4}
      palette={question.colorPalette ?? ColorPalette.PALETTE_1}
    />
  );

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
        sx={{ width: isPresentationQuestion || isWordCloudQuestion ? "100%" : "70%" }}>
        {isWordCloudQuestion ? (
          hasMedia ? (
            <Box sx={wordCloudWithMediaContainerStyle}>
              <Box sx={wordCloudWithMediaLeftPanelStyle}>
                {questionText && (
                  <Typography fontSize="1.3cqw" whiteSpace="pre-line" textAlign="center" paddingBottom={"0.75rem"}>
                    {questionText}
                  </Typography>
                )}
                <Box sx={wordCloudWithMediaImageBoxStyle}>
                  <FilePreview question={question} isIntoSlidePreview={true} isFullsize={true} />
                </Box>
              </Box>
              <Box sx={wordCloudWithMediaRightPanelStyle}>{renderWordCloud()}</Box>
            </Box>
          ) : (
            <Box sx={wordCloudNoMediaContainerStyle}>
              {questionText && (
                <Typography fontSize="2cqw" whiteSpace="pre-line" textAlign="center">
                  {questionText}
                </Typography>
              )}
              <Box sx={wordCloudNoMediaBoxStyle}>
                <WordCloudDisplay
                  words={flashquizzWordCloudAnswers}
                  cloudHeight={1192}
                  cloudWidth={1500}
                  random={() => 0.4}
                  palette={question.colorPalette ?? ColorPalette.PALETTE_1}
                />
              </Box>
            </Box>
          )
        ) : (
          <>
            {questionText ? (
              <Typography fontSize={isPresentationQuestion ? "1.1cqw" : "2.3cqw"} whiteSpace="pre-line">
                {questionText}
              </Typography>
            ) : null}
            {question.mediaFile ? (
              <Stack justifyContent="center" alignItems="center" sx={mediaFileStackStyle}>
                <FilePreview question={question} isIntoSlidePreview={true} />
              </Stack>
            ) : null}
          </>
        )}
      </Stack>

      {!isPresentationQuestion && !isWordCloudQuestion ? (
        <Box sx={backgroundSlideBoxStyle}>
          <BackgroundSlide width="100%" style={{ borderRadius: "0 4px 4px 0" }} />
          <Stack justifyContent="space-between" alignItems="flex-end" sx={backgroundSlideInnerStackStyle}>
            <Box sx={{ flexShrink: 0 }}>
              <FlashQuizzLogo width="4.3cqw" color="#FFFFFF" />
            </Box>
          </Stack>
        </Box>
      ) : null}
    </Stack>
  );
};
