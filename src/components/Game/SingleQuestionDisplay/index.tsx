import { Box, CardMedia, Typography } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { useEnvironment } from "@/providers/EnvironmentProvider";

import { answerQuestionStyle, boxContainerStyle, questionTextStyle } from "./style";
import { ISingleQuestionDisplayProps } from "./types";

export const SingleQuestionDisplay: FC<ISingleQuestionDisplayProps> = ({ handleLogout, onComplete, isMobile }) => {
  const { t } = useTranslation();
  const questionFileUrl = "/images/logo.svg"; //TODO  const questionFileUrl = fileUrl(question.file);
  const environnement = useEnvironment();
  const [count, setCount] = useState<number>(parseInt(environnement.transitionTime));
  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    } else {
      onComplete();
    }
  }, [count, onComplete]);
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
