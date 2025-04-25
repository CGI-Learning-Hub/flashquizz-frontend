import { RefObject, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_END_GAP,
  PRESENTATION_SLIDE_END_SUBTEXT_FONT_SIZE,
  PRESENTATION_SLIDE_END_TEXT_FONT_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_WIDTH,
} from "../const";
import { IPresentationEndTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (parentSlideRef: RefObject<HTMLDivElement>): IPresentationEndTransformedSizes => {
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
    textFontSize: transformSize(PRESENTATION_SLIDE_END_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    subTextFontSize: transformSize(PRESENTATION_SLIDE_END_SUBTEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slideGap: transformSize(PRESENTATION_SLIDE_END_GAP, sizeRatioToMaxWidth),
    scale: sizeRatioToMaxWidth,
  };
};
