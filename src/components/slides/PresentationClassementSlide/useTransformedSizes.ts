import { RefObject, useEffect, useState } from "react";

import {
  PRESENTATION_SLIDE_CLASSEMENT_BORDER_LEFT,
  PRESENTATION_SLIDE_CLASSEMENT_BORDER_RADIUS,
  PRESENTATION_SLIDE_CLASSEMENT_GAP,
  PRESENTATION_SLIDE_CLASSEMENT_ICON_SIZE,
  PRESENTATION_SLIDE_CLASSEMENT_PADDING,
  PRESENTATION_SLIDE_CLASSEMENT_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_MIDDLETEXT_FONT_SIZE,
  PRESENTATION_SLIDE_PODIUM_GAP,
  PRESENTATION_SLIDE_PODIUM_HEIGHT,
  PRESENTATION_SLIDE_PODIUM_ICON_SIZE,
  PRESENTATION_SLIDE_PODIUM_NUMBER_FONT_SIZE,
  PRESENTATION_SLIDE_PODIUM_PADDING,
  PRESENTATION_SLIDE_PODIUM_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_WIDTH,
  SLIDE_MIN_PADDING,
} from "../const";
import { IPresentationClassementTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (
  parentSlideRef: RefObject<HTMLDivElement>,
): IPresentationClassementTransformedSizes => {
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
    titleFontSize: transformSize(PRESENTATION_SLIDE_HEADER_MIDDLETEXT_FONT_SIZE, sizeRatioToMaxWidth),
    slidePadding: transformSize(SLIDE_MIN_PADDING, sizeRatioToMaxWidth),
    scale: sizeRatioToMaxWidth / 1.4,
    podiumTextFontSize: transformSize(PRESENTATION_SLIDE_PODIUM_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    podiumNumberFontSize: transformSize(PRESENTATION_SLIDE_PODIUM_NUMBER_FONT_SIZE, sizeRatioToMaxWidth),
    podiumHeight: transformSize(PRESENTATION_SLIDE_PODIUM_HEIGHT, sizeRatioToMaxWidth),
    podiumIconSize: transformSize(PRESENTATION_SLIDE_PODIUM_ICON_SIZE, sizeRatioToMaxWidth),
    podiumPadding: transformSize(PRESENTATION_SLIDE_PODIUM_PADDING, sizeRatioToMaxWidth),
    podiumGap: transformSize(PRESENTATION_SLIDE_PODIUM_GAP, sizeRatioToMaxWidth),
    listItemTextFontSize: transformSize(PRESENTATION_SLIDE_CLASSEMENT_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    listItemIconSize: transformSize(PRESENTATION_SLIDE_CLASSEMENT_ICON_SIZE, sizeRatioToMaxWidth),
    listItemPadding: transformSize(PRESENTATION_SLIDE_CLASSEMENT_PADDING, sizeRatioToMaxWidth),
    listItemBorderRadius: transformSize(PRESENTATION_SLIDE_CLASSEMENT_BORDER_RADIUS, sizeRatioToMaxWidth),
    listItemGap: transformSize(PRESENTATION_SLIDE_CLASSEMENT_GAP, sizeRatioToMaxWidth),
    podiumBorderLeftSize: transformSize(PRESENTATION_SLIDE_CLASSEMENT_BORDER_LEFT, sizeRatioToMaxWidth),
  };
};
