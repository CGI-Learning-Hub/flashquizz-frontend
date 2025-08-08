import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { IPresentationWaitingSlideProps } from "@/components/slides/PresentationWaitingSlide/types";
import { useSlideSize } from "@/providers/SlideSizeProvider";

export const PresentationWaitingSlide: FC<IPresentationWaitingSlideProps> = ({
  game,
  gameMembersSize,
  maxQuestionSize,
  currentQuestionNumber,
  title,
  timerDuration = 5,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { textFontSize, timerSize, slideMinPadding, timerStrokeWidth } = useSlideSize();
  const [key, setKey] = useState<number>(0);
  const [remaining, setRemaining] = useState(timerDuration);

  useEffect(() => {
    setRemaining(timerDuration);
    setKey(k => k + 1);
  }, [title, timerDuration]);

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
    <PresentationSlide gameMembersSize={gameMembersSize} quizzTitle={game?.quizz.title}>
      <Typography
        fontSize={textFontSize * 0.8}
        position="absolute"
        top={slideMinPadding}
        left="0"
        textAlign="center"
        color="text.secondary">
        {t("flashquizz.game.questions.count", { questionsCount: currentQuestionNumber, maxQuestions: maxQuestionSize })}
      </Typography>
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" height="100%">
        <Typography fontSize={textFontSize} marginBottom={slideMinPadding * 0.5}>
          {title}
        </Typography>
        <CircleTimer
          key={key}
          defaultDuration={timerDuration}
          size={timerSize}
          strokeWidth={timerStrokeWidth}
          fontSize={0}
          color={theme.palette.primary.main as ColorFormat}
          remainingTime={remaining}
        />
      </Box>
    </PresentationSlide>
  );
};
