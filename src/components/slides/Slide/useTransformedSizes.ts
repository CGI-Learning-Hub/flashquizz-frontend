import { RefObject, useEffect, useState } from "react";

import {
  SLIDE_MAX_FLASH_QUIZZ_LOGO_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_PADDING,
  SLIDE_MAX_QUESTION_FONT_SIZE,
  SLIDE_MAX_QUESTION_ICON_SIZE,
  SLIDE_MAX_TIMER_FONT_SIZE,
  SLIDE_MAX_TIMER_SIZE,
  SLIDE_MAX_TIMER_STROKE_WIDTH,
  SLIDE_MAX_TITLE_FONT_SIZE,
  SLIDE_MAX_WIDTH,
} from "./const";
import { AllTransformedSizes } from "./types";

const transfomSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (parentSlideRef: RefObject<HTMLDivElement>): AllTransformedSizes => {
  const [parentWidth, setParentWidth] = useState<number>(SLIDE_MAX_WIDTH);
  const [parentHeight, setParentHeight] = useState<number>(SLIDE_MAX_HEIGHT);

  const [sizeRatioToMaxWidth, setSizeRatioToMaxWidth] = useState<number>(1); // .5 if current width is half of max width

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      const width = parentSlideRef.current?.clientWidth;
      const height = parentSlideRef.current?.clientHeight;

      if (width && height) {
        setParentWidth(width);
        setParentHeight(height);
      }
    });

    if (parentSlideRef.current) {
      resizeObserver.observe(parentSlideRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const ratio = Math.min(parentWidth / SLIDE_MAX_WIDTH, parentHeight / SLIDE_MAX_HEIGHT);
    setSizeRatioToMaxWidth(ratio);
  }, [parentWidth, parentHeight]);

  return {
    slidePadding: transfomSize(SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
    titleFontSize: transfomSize(SLIDE_MAX_TITLE_FONT_SIZE, sizeRatioToMaxWidth),
    questionFontSize: transfomSize(SLIDE_MAX_QUESTION_FONT_SIZE, sizeRatioToMaxWidth),
    questionIconSize: transfomSize(SLIDE_MAX_QUESTION_ICON_SIZE, sizeRatioToMaxWidth),
    flashQuizzFontSize: transfomSize(SLIDE_MAX_FLASH_QUIZZ_LOGO_SIZE, sizeRatioToMaxWidth),
    timerSize: transfomSize(SLIDE_MAX_TIMER_SIZE, sizeRatioToMaxWidth),
    timerStrokeWidth: transfomSize(SLIDE_MAX_TIMER_STROKE_WIDTH, sizeRatioToMaxWidth),
    timerFontSize: transfomSize(SLIDE_MAX_TIMER_FONT_SIZE, sizeRatioToMaxWidth),
  };
};
