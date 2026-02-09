import { Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { IQuizGameState } from "@/core/enum/gameState";
import { useGameProvider } from "@/providers/GameProvider";

export const WaitingMessage: FC = () => {
  const { t } = useTranslation();
  const { currentStep } = useGameProvider();

  return (
    <Stack flex={1} justifyContent="center" alignItems="center">
      <Typography component="h3" fontSize={{ mobile: "1.5rem", tablet: "1.75rem", laptop: "2rem" }} align="center">
        {currentStep === IQuizGameState.BEFORE_QUESTION
          ? t("flashquizz.game.players.second.message.to.wait.next.question")
          : t("flashquizz.game.players.first.message.to.wait.next.question")}
      </Typography>
    </Stack>
  );
};
