import { Box, CardMedia, Typography } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { COUNTDOWN_BEFORE_ANSWERS } from "@/core/const";

import { answerQuestionStyle, boxContainerStyle, questionTextStyle } from "./style";
import { SingleQuestionDisplayProps } from "./types";

export const SingleQuestionDisplay: FC<SingleQuestionDisplayProps> = ({ handleLogOut, onComplete }) => {
  const { t } = useTranslation();
  const questionFileUrl = "/images/logo.svg"; //TODO  const questionFileUrl = fileUrl(question.file);
  const [count, setCount] = useState<number>(COUNTDOWN_BEFORE_ANSWERS);
  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [count, onComplete]);
  return (
    <HeaderPlayer handleLogOut={handleLogOut}>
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
