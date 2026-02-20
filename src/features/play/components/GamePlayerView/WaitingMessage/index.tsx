import { Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { GameStep } from "@/shared/enums/gameStep";
import { useGame } from "@/shared/providers/GameProvider";

export const WaitingMessage: FC = () => {
  const { t } = useTranslation();
  const { currentStep } = useGame();

  return (
    <Stack flex={1} justifyContent="center" alignItems="center">
      <Typography component="h1" fontSize={{ mobile: "1.5rem", tablet: "1.75rem", laptop: "2rem" }} align="center">
        {currentStep === GameStep.BEFORE_QUESTION
          ? t("flashquizz.game.players.second.message.to.wait.next.question")
          : t("flashquizz.game.players.first.message.to.wait.next.question")}
      </Typography>
    </Stack>
  );
};
