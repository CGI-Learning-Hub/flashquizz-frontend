import { Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { ColorFormat, CountdownCircleTimer } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { useEnvironment } from "@/shared/providers/EnvironmentProvider";
import { useGame } from "@/shared/providers/GameProvider";
import { useSlideContainer } from "@/shared/providers/SlideContainerProvider";

export const PresentationWaitingSlide: FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { currentQuestion } = useGame();
  const environment = useEnvironment();
  const { cqwToPx } = useSlideContainer();

  return (
    <Stack sx={{ width: "100%", height: "100%" }}>
      <Stack flex={1} justifyContent="center" alignItems="center" spacing="3cqw">
        <Typography fontSize="2.3cqw">
          {currentQuestion?.orderNum === 1
            ? t("flashquizz.game.presentation.quizz.start")
            : t("flashquizz.game.players.second.message.to.wait.next.question")}
        </Typography>
        <CountdownCircleTimer
          duration={parseInt(environment.transitionTime)}
          colors={theme.palette.primary.main as ColorFormat}
          isPlaying
          size={cqwToPx(7)}
          strokeWidth={cqwToPx(0.3)}
        />
      </Stack>
    </Stack>
  );
};
