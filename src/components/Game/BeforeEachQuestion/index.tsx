import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";

import { styleTextNextQuestion } from "./style";
import { BeforeEachQuestionProps } from "./types";

export const BeforeEachQuestion: FC<BeforeEachQuestionProps> = ({ handleLogOut }) => {
  const { t } = useTranslation();
  return (
    <Box display="flex" flexDirection="column" height="100%">
      <HeaderPlayer handleLogOut={handleLogOut} />
      <Box display="flex" justifyContent="center" alignItems="center" sx={{flexGrow:"1"}}>
        <Typography component="h3" sx={styleTextNextQuestion}>
          {
            t("flashquizz.game.players.first.message.to.wait.next.question")
            /*TODO si la question est lancée t("flashquizz.game.players.second.message.to.wait.next.question")*/
          }
        </Typography>
      </Box>
    </Box>
  );
};
