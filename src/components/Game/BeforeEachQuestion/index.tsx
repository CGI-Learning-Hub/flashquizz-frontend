import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";

import { styleTextNextQuestion } from "./style";
import { IBeforeEachQuestionProps } from "./types";

export const BeforeEachQuestion: FC<IBeforeEachQuestionProps> = ({ handleLogout }) => {
  const { t } = useTranslation();
  return (
    <HeaderPlayer handleLogout={handleLogout}>
      <Box display="flex" justifyContent="center" alignItems="center" flexGrow="1">
        <Typography component="h3" sx={styleTextNextQuestion}>
          {
            /*TODO On reste sur ce message si la question est de type présentation */
            t("flashquizz.game.players.first.message.to.wait.next.question")
            /*TODO si la question est lancée et de type différent de présentation
            t("flashquizz.game.players.second.message.to.wait.next.question")*/
          }
        </Typography>
      </Box>
    </HeaderPlayer>
  );
};
