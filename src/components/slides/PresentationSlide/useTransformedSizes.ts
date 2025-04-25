import { ForwardedRef, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE,
  PRESENTATION_SLIDE_LOGO_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_WIDTH,
  SLIDE_MIN_PADDING,
} from "../const";
import { IPresentationTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (parentSlideRef: ForwardedRef<HTMLDivElement>): IPresentationTransformedSizes => {
  const [parentWidth, setParentWidth] = useState<number>(SLIDE_MAX_WIDTH);
  const [parentHeight, setParentHeight] = useState<number>(SLIDE_MAX_HEIGHT);

  const [sizeRatioToMaxWidth, setSizeRatioToMaxWidth] = useState<number>(1); // .5 if current width is half of max width

  useEffect(() => {
    // Vérifions si parentSlideRef est un objet avec current
    if (!parentSlideRef || typeof parentSlideRef === "function") return;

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
  }, [parentSlideRef]);

  useEffect(() => {
    const ratio = Math.min(parentWidth / SLIDE_MAX_WIDTH, parentHeight / SLIDE_MAX_HEIGHT);
    setSizeRatioToMaxWidth(ratio);
  }, [parentWidth, parentHeight]);

  return {
    logoSize: transformSize(PRESENTATION_SLIDE_LOGO_SIZE, sizeRatioToMaxWidth),
    headerTitleFontSize: transformSize(PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE, sizeRatioToMaxWidth),
    headerTextFontSize: transformSize(PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slidePadding: transformSize(SLIDE_MIN_PADDING, sizeRatioToMaxWidth),
  };
};
