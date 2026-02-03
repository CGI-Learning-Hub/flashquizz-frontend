import { Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";
import { useSlideContainer } from "@/providers/SlideContainerProvider";

export const PresentationWaitingSlide: FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { currentQuestion } = useGameProvider();
  const environment = useEnvironment();
  const { cqwToPx } = useSlideContainer();

  const timerDuration = parseInt(environment.transitionTime);
  const [key, setKey] = useState<number>(0);
  const [remaining, setRemaining] = useState(timerDuration);

  useEffect(() => {
    setRemaining(timerDuration);
    setKey(k => k + 1);
  }, [timerDuration]);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = window.setTimeout(() => {
      setRemaining(r => r - 1);
    }, 1000);
    return () => {
      clearTimeout(id);
    };
  }, [remaining]);

  return (
    <Stack sx={{ width: "100%", height: "100%" }}>
      <Stack flex={1} justifyContent="center" alignItems="center" spacing="3cqw">
        <Typography fontSize="2.3cqw">
          {currentQuestion?.orderNum === 1
            ? t("flashquizz.game.presentation.quizz.start")
            : t("flashquizz.game.players.second.message.to.wait.next.question")}
        </Typography>
        <CircleTimer
          key={key}
          defaultDuration={timerDuration}
          size={cqwToPx(7)}
          strokeWidth={cqwToPx(0.3)}
          showContent={false}
          fontSize={0}
          color={theme.palette.primary.main as ColorFormat}
          remainingTime={remaining}
        />
      </Stack>
    </Stack>
  );
};
