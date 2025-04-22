import { RefObject, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE,
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  SLIDE_MAX_FLASH_QUIZZ_LOGO_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_PADDING,
  SLIDE_MAX_QUESTION_FONT_SIZE,
  SLIDE_MAX_QUESTION_ICON_SIZE,
  SLIDE_MAX_QUESTION_TEXT_FONT_SIZE,
  SLIDE_MAX_TIMER_FONT_SIZE,
  SLIDE_MAX_TIMER_SIZE,
  SLIDE_MAX_TIMER_STROKE_WIDTH,
  SLIDE_MAX_WIDTH,
  SLIDE_MIN_PADDING,
  SLIDE_PREVIEW_PADDING,
  SLIDE_PREVIEW_QUESTION_FONT_SIZE,
  SLIDE_PREVIEW_QUESTION_ICON_SIZE,
  SLIDE_PREVIEW_QUESTION_TEXT_FONT_SIZE,
  SLIDE_PREVIEW_TITLE_FONT_SIZE,
} from "../const";
import { IAllTransformedSizes } from "./types";

const transfomSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (
  parentSlideRef: RefObject<HTMLDivElement>,
  isPreview: boolean,
): IAllTransformedSizes => {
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
    slidePadding: isPreview ? SLIDE_PREVIEW_PADDING : transfomSize(SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
    titleFontSize: isPreview
      ? SLIDE_PREVIEW_TITLE_FONT_SIZE
      : transfomSize(PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE, sizeRatioToMaxWidth),
    questionFontSize: isPreview
      ? SLIDE_PREVIEW_QUESTION_FONT_SIZE
      : transfomSize(SLIDE_MAX_QUESTION_FONT_SIZE, sizeRatioToMaxWidth),
    questionIconSize: isPreview
      ? SLIDE_PREVIEW_QUESTION_ICON_SIZE
      : transfomSize(SLIDE_MAX_QUESTION_ICON_SIZE, sizeRatioToMaxWidth),
    flashQuizzFontSize: transfomSize(SLIDE_MAX_FLASH_QUIZZ_LOGO_SIZE, sizeRatioToMaxWidth),
    timerSize: transfomSize(SLIDE_MAX_TIMER_SIZE, sizeRatioToMaxWidth),
    timerStrokeWidth: transfomSize(SLIDE_MAX_TIMER_STROKE_WIDTH, sizeRatioToMaxWidth),
    timerFontSize: transfomSize(SLIDE_MAX_TIMER_FONT_SIZE, sizeRatioToMaxWidth),
    textFontSize: transfomSize(PRESENTATION_SLIDE_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slideMinPadding: transfomSize(SLIDE_MIN_PADDING, sizeRatioToMaxWidth),
    scale: sizeRatioToMaxWidth,
    questionTextFontSize: isPreview
      ? SLIDE_PREVIEW_QUESTION_TEXT_FONT_SIZE
      : transfomSize(SLIDE_MAX_QUESTION_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
  };
};
