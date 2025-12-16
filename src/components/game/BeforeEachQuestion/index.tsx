import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { HeaderPlayer } from "@/components/headers/HeaderPlayer";

import { styleTextNextQuestion } from "./style";
import { IBeforeEachQuestionProps } from "./types";

export const BeforeEachQuestion: FC<IBeforeEachQuestionProps> = ({
  handleLogout,
  i18nKeyText = "flashquizz.game.players.first.message.to.wait.next.question",
}) => {
  const { t } = useTranslation();
  return (
    <HeaderPlayer handleLogout={handleLogout as () => Promise<void>}>
      <Box display="flex" justifyContent="center" alignItems="center" flexGrow="1">
        <Typography component="h3" sx={styleTextNextQuestion}>
          {t(i18nKeyText)}
        </Typography>
      </Box>
    </HeaderPlayer>
  );
};
