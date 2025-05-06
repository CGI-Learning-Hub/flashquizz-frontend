import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { FC, useCallback, useEffect, useRef, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { IPresentationWaitingSlideProps } from "@/components/slides/PresentationWaitingSlide/types";
import { useTransformedSizes } from "@/components/slides/PresentationWaitingSlide/useTransformedSizes";

export const PresentationWaitingSlide: FC<IPresentationWaitingSlideProps> = ({
  title,
  timerDuration = 5,
  handleEndTimer,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const { textFontSize, timerSize, slidePadding, timerStrokeWidth } = useTransformedSizes(parentSlideRef);
  const [key, setKey] = useState<number>(0);

  const resetTimer = useCallback(() => {
    setKey(prevKey => prevKey + 1); // change la clé pour forcer remonter le composant
  }, []);

  // quand le titre change, on reset le timer
  useEffect(() => {
    resetTimer();
  }, [title]);

  return (
    <PresentationSlide ref={parentSlideRef}>
      <Typography
        fontSize={textFontSize * 0.8}
        position="absolute"
        top={slidePadding}
        left="0"
        textAlign="center"
        color="text.secondary">
        {t("flashquizz.game.questions.count", { questionsCount: 1, maxQuestions: 5 }) /* TODO à changer */}
      </Typography>
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" height="100%">
        <Typography fontSize={textFontSize} marginBottom={slidePadding * 0.5}>
          {title}
        </Typography>
        <CircleTimer
          key={key}
          duration={timerDuration}
          size={timerSize}
          strokeWidth={timerStrokeWidth}
          fontSize={0}
          color={theme.palette.primary.main as ColorFormat}
          onComplete={handleEndTimer}
          showContent={false}
        />
      </Box>
    </PresentationSlide>
  );
};
