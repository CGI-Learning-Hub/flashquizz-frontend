import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { useGame } from "@/providers/GameProvider";

import { filePreviewWrapperStyle, slideTypoStyle } from "./style";

export const PresentationStartSlide: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, maxQuestionSize } = useGame();

  if (!currentQuestion) {
    return null;
  }

  return (
    <Stack alignItems="center" height="100%">
      {currentQuestion.mediaFile ? (
        <Box sx={filePreviewWrapperStyle(!currentQuestion.questionText)}>
          <FilePreview question={currentQuestion} isIntoSlidePreview={false} />
        </Box>
      ) : null}
      {currentQuestion.mediaFile && currentQuestion.questionText ? (
        <Stack direction="row" alignItems="center" spacing="1.5cqw" sx={{ mt: "4cqw", width: "100%" }}>
          <Typography fontSize="1.5cqw" color="text.primary" sx={slideTypoStyle}>
            {currentQuestion.questionText}
          </Typography>
        </Stack>
      ) : null}
      <Stack direction="row" alignItems="center" spacing="1.5cqw" sx={{ marginTop: "auto" }}>
        <QuestionIcon questionType={currentQuestion.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
        <Typography fontSize="2.3cqw" color="secondary.main" sx={slideTypoStyle}>
          {currentQuestion.title}
        </Typography>
      </Stack>
      <Typography fontSize="1.7cqw" color="text.secondary" sx={{ marginTop: "1.2cqw" }}>
        {t("flashquizz.game.questionProgress", { current: currentQuestion.orderNum, total: maxQuestionSize })}
      </Typography>
      <Box />
    </Stack>
  );
};
