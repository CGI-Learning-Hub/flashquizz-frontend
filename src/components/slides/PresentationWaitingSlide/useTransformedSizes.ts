import { RefObject, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_TIMER_SIZE,
  PRESENTATION_SLIDE_TIMER_STROKE_WIDTH,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_WIDTH,
  SLIDE_MIN_PADDING,
} from "../const";
import { IPresentationWaitingTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (
  parentSlideRef: RefObject<HTMLDivElement>,
): IPresentationWaitingTransformedSizes => {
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
    textFontSize: transformSize(PRESENTATION_SLIDE_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    timerSize: transformSize(PRESENTATION_SLIDE_TIMER_SIZE, sizeRatioToMaxWidth),
    slidePadding: transformSize(SLIDE_MIN_PADDING, sizeRatioToMaxWidth),
    timerStrokeWidth: transformSize(PRESENTATION_SLIDE_TIMER_STROKE_WIDTH, sizeRatioToMaxWidth),
  };
};
