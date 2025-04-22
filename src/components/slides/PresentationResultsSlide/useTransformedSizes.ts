import { ForwardedRef, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_GRAPH_DIVIDER_MARGIN,
  PRESENTATION_SLIDE_GRAPH_DIVIDER_WIDTH,
  PRESENTATION_SLIDE_GRAPH_ICON_SIZE,
  PRESENTATION_SLIDE_GRAPH_LABEL_FONT_SIZE,
  PRESENTATION_SLIDE_GRAPH_PADDING_BOTTOM,
  PRESENTATION_SLIDE_GRAPH_VALUES_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE,
  PRESENTATION_SLIDE_QUESTION_ICON_SIZE,
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_PADDING,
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
    questionIconSize: transformSize(PRESENTATION_SLIDE_QUESTION_ICON_SIZE, sizeRatioToMaxWidth),
    titleFontSize: transformSize(PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE, sizeRatioToMaxWidth),
    textFontSize: transformSize(PRESENTATION_SLIDE_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slidePadding: transformSize(SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
    headerTextFontSize: transformSize(PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slideMinPadding: transformSize(SLIDE_MIN_PADDING, sizeRatioToMaxWidth),
    scale: sizeRatioToMaxWidth,
    graphLabelFontSize: transformSize(PRESENTATION_SLIDE_GRAPH_LABEL_FONT_SIZE, sizeRatioToMaxWidth),
    graphValuesFontSize: transformSize(PRESENTATION_SLIDE_GRAPH_VALUES_FONT_SIZE, sizeRatioToMaxWidth),
    graphPaddingBottom: transformSize(PRESENTATION_SLIDE_GRAPH_PADDING_BOTTOM, sizeRatioToMaxWidth),
    graphIconSize: transformSize(PRESENTATION_SLIDE_GRAPH_ICON_SIZE, sizeRatioToMaxWidth),
    graphDividerWidth: transformSize(PRESENTATION_SLIDE_GRAPH_DIVIDER_WIDTH, sizeRatioToMaxWidth),
    graphDividerMargin: transformSize(PRESENTATION_SLIDE_GRAPH_DIVIDER_MARGIN, sizeRatioToMaxWidth),
  };
};
