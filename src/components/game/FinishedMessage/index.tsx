import { Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

export const FinishedMessage: FC = () => {
  const { t } = useTranslation();

  return (
    <Stack flex={1} justifyContent="center" alignItems="center" spacing={6}>
      <Typography fontSize={{ mobile: "1.5rem", tablet: "2rem", laptop: "2.75rem" }} align="center">
        {t("flashquizz.game.players.finished.quiz")}
      </Typography>
      <Typography fontSize={{ mobile: "1rem", laptop: "1.25rem" }} fontStyle="italic" align="center">
        {t("flashquizz.game.players.finished.quiz.exit")}
      </Typography>
    </Stack>
  );
};
