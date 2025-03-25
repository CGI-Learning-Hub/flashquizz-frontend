import { Dispatch, RefObject, SetStateAction, useEffect, useState } from "react";

import {
  FIRST_SLIDE_MAX_CODE_WRAPPER_CODE_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_HEIGHT,
  FIRST_SLIDE_MAX_CODE_WRAPPER_MARGIN_LEFT,
  FIRST_SLIDE_MAX_CODE_WRAPPER_PADDING,
  FIRST_SLIDE_MAX_CODE_WRAPPER_TEXT_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_URL_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_WIDTH,
  FIRST_SLIDE_MAX_FLASH_QUIZZ_FONTSIZE,
  FIRST_SLIDE_MAX_HEIGHT,
  FIRST_SLIDE_MAX_LOGO_SIZE,
  FIRST_SLIDE_MAX_PADDING,
  FIRST_SLIDE_MAX_QUIZZ_FONTSIZE,
  FIRST_SLIDE_MAX_QUIZZ_PADDING,
  FIRST_SLIDE_MAX_QUIZZ_WIDTH,
  FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE,
  FIRST_SLIDE_MAX_WIDTH,
  FIRST_SLIDE_RATIO,
} from "./const";
import { AllTransformedSizes } from "./types";

const transfomSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (
  parentSlideRef: RefObject<HTMLDivElement>,
  setIsFullWidth: Dispatch<SetStateAction<boolean>>,
): AllTransformedSizes => {
  const [parentWidth, setParentWidth] = useState<number>(FIRST_SLIDE_MAX_WIDTH);
  const [parentHeight, setParentHeight] = useState<number>(FIRST_SLIDE_MAX_HEIGHT);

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
    const ratio = Math.min(parentWidth / FIRST_SLIDE_MAX_WIDTH, parentHeight / FIRST_SLIDE_MAX_HEIGHT);
    setSizeRatioToMaxWidth(ratio);
    setIsFullWidth(!!parentWidth && !!parentHeight && parentWidth / parentHeight < FIRST_SLIDE_RATIO);
  }, [parentWidth, parentHeight]);

  return {
    slidePadding: transfomSize(FIRST_SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
    logoSize: transfomSize(FIRST_SLIDE_MAX_LOGO_SIZE, sizeRatioToMaxWidth),
    flashQuizzFontSize: transfomSize(FIRST_SLIDE_MAX_FLASH_QUIZZ_FONTSIZE, sizeRatioToMaxWidth),
    quizzFontSize: transfomSize(FIRST_SLIDE_MAX_QUIZZ_FONTSIZE, sizeRatioToMaxWidth),
    quizzWidth: transfomSize(FIRST_SLIDE_MAX_QUIZZ_WIDTH, sizeRatioToMaxWidth),
    quizzPadding: transfomSize(FIRST_SLIDE_MAX_QUIZZ_PADDING, sizeRatioToMaxWidth),
    codeWrapperWidth: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_WIDTH, sizeRatioToMaxWidth),
    codeWrapperHeight: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_HEIGHT, sizeRatioToMaxWidth),
    codeWrapperPadding: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_PADDING, sizeRatioToMaxWidth),
    codeWrapperMarginLeft: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_MARGIN_LEFT, sizeRatioToMaxWidth),
    codeWrapperCodeFontSize: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_CODE_FONT_SIZE, sizeRatioToMaxWidth),
    codeWrapperTextFontSize: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    codeWrapperUrlFontSize: transfomSize(FIRST_SLIDE_MAX_CODE_WRAPPER_URL_FONT_SIZE, sizeRatioToMaxWidth),
    textInfoFontSize: transfomSize(FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE, sizeRatioToMaxWidth),
  };
};
