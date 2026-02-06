import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FilePreview } from "@/components/FilePreview";
import { useGameProvider } from "@/providers/GameProvider";

import { filePreviewWrapperStyle } from "./style";

export const SingleQuestionDisplay: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion } = useGameProvider();

  if (!currentQuestion) return null;

  return (
    <Stack flex={1} justifyContent="center" alignItems="center" spacing={4}>
      <Typography
        component="h3"
        fontSize={{ mobile: "1rem", tablet: "1.25rem", laptop: "1.5rem" }}
        fontStyle="italic"
        color="text.secondary">
        {t("flashquizz.game.players.answer.question")}
      </Typography>
      {currentQuestion.questionText ? (
        <Typography
          component="h1"
          fontSize={{ mobile: "1.5rem", tablet: "2.5rem", laptop: "3.75rem" }}
          textAlign="center"
          sx={{ wordBreak: "keep-all" }}>
          {currentQuestion.questionText}
        </Typography>
      ) : null}
      {currentQuestion.mediaFile ? (
        <Box sx={filePreviewWrapperStyle}>
          <FilePreview question={currentQuestion} isIntoSlidePreview={false} />
        </Box>
      ) : null}
    </Stack>
  );
};
