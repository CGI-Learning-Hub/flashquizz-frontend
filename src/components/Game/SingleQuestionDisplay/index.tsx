import { Box, CardMedia, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";

import { answerQuestionStyle, boxContainerStyle, questionTextStyle } from "./style";
import { ISingleQuestionDisplayProps } from "./types";

export const SingleQuestionDisplay: FC<ISingleQuestionDisplayProps> = ({ handleLogout, isMobile }) => {
  const { t } = useTranslation();
  const questionFileUrl = "/images/logo.svg"; //TODO  const questionFileUrl = fileUrl(question.file);

  return (
    <HeaderPlayer handleLogout={handleLogout} isMobile={isMobile}>
      <Box sx={boxContainerStyle}>
        <Typography component="h3" color="text.secondary" sx={answerQuestionStyle}>
          {t("flashquizz.game.players.answer.question")}
        </Typography>

        <Typography component="h1" sx={questionTextStyle}>
          {/*TODO afficher le questionText de la question en cours */}
          {"Qui a découvert l'Amérique en 1492 ?"}
        </Typography>

        <Box>
          <CardMedia component="img" image={questionFileUrl} height="auto" />
        </Box>
      </Box>
    </HeaderPlayer>
  );
};
