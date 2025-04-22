import { RefObject, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_QUESTION_ICON_SIZE,
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_PADDING,
  SLIDE_MAX_WIDTH,
} from "../const";
import { IPresentationStartTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (parentSlideRef: RefObject<HTMLDivElement>): IPresentationStartTransformedSizes => {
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
    questionIconSize: transformSize(PRESENTATION_SLIDE_QUESTION_ICON_SIZE, sizeRatioToMaxWidth),
    slidePadding: transformSize(SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
  };
};
