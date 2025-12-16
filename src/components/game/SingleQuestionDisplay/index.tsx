import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FilePreview } from "@/components/FilePreview";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { useGameProvider } from "@/providers/GameProvider";

import { answerQuestionStyle, boxContainerStyle, filePreviewWrapperStyle, questionTextStyle } from "./style";
import { ISingleQuestionDisplayProps } from "./types";

export const SingleQuestionDisplay: FC<ISingleQuestionDisplayProps> = ({ handleLogout, isMobile }) => {
  const { t } = useTranslation();
  const { currentQuestion } = useGameProvider();

  if (!currentQuestion) return null;

  return (
    <HeaderPlayer handleLogout={handleLogout as () => Promise<void>} isMobile={isMobile}>
      <Box sx={boxContainerStyle}>
        <Typography component="h3" color="text.secondary" sx={answerQuestionStyle}>
          {t("flashquizz.game.players.answer.question")}
        </Typography>

        {currentQuestion.questionText && (
          <Typography component="h1" sx={questionTextStyle}>
            {currentQuestion.questionText}
          </Typography>
        )}

        {currentQuestion.mediaFile && (
          <Box sx={filePreviewWrapperStyle}>
            <FilePreview question={currentQuestion} isIntoSlidePreview={false} />
          </Box>
        )}
      </Box>
    </HeaderPlayer>
  );
};
