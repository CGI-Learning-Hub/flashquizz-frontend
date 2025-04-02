import { Dispatch, RefObject, SetStateAction, useEffect, useState } from "react";

import {
  FIRST_SLIDE_MAX_BUTTON_ICON_SIZE,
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
  FIRST_SLIDE_MAX_QR_CODE_SIZE,
  FIRST_SLIDE_MAX_QUIZZ_FONTSIZE,
  FIRST_SLIDE_MAX_QUIZZ_PADDING,
  FIRST_SLIDE_MAX_QUIZZ_WIDTH,
  FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE,
  FIRST_SLIDE_MAX_WIDTH,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_CODE_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_HEIGHT,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_MARGIN_LEFT,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_PADDING,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_TEXT_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_URL_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_WIDTH,
  FIRST_SLIDE_PREVIEW_FLASH_QUIZZ_FONTSIZE,
  FIRST_SLIDE_PREVIEW_LOGO_SIZE,
  FIRST_SLIDE_PREVIEW_PADDING,
  FIRST_SLIDE_PREVIEW_QUIZZ_FONTSIZE,
  FIRST_SLIDE_PREVIEW_QUIZZ_PADDING,
  FIRST_SLIDE_PREVIEW_QUIZZ_WIDTH,
  FIRST_SLIDE_RATIO,
} from "./const";
import { AllTransformedSizes } from "./types";

const transformSize = (size: number, ratio: number): number => size * ratio;

export const useTransformedSizes = (
  parentSlideRef: RefObject<HTMLDivElement>,
  setIsFullWidth: Dispatch<SetStateAction<boolean>>,
  isPreview: boolean,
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
    slidePadding: isPreview ? FIRST_SLIDE_PREVIEW_PADDING : transformSize(FIRST_SLIDE_MAX_PADDING, sizeRatioToMaxWidth),
    logoSize: isPreview ? FIRST_SLIDE_PREVIEW_LOGO_SIZE : transformSize(FIRST_SLIDE_MAX_LOGO_SIZE, sizeRatioToMaxWidth),
    flashQuizzFontSize: isPreview
      ? FIRST_SLIDE_PREVIEW_FLASH_QUIZZ_FONTSIZE
      : transformSize(FIRST_SLIDE_MAX_FLASH_QUIZZ_FONTSIZE, sizeRatioToMaxWidth),
    quizzFontSize: isPreview
      ? FIRST_SLIDE_PREVIEW_QUIZZ_FONTSIZE
      : transformSize(FIRST_SLIDE_MAX_QUIZZ_FONTSIZE, sizeRatioToMaxWidth),
    quizzWidth: isPreview
      ? FIRST_SLIDE_PREVIEW_QUIZZ_WIDTH
      : transformSize(FIRST_SLIDE_MAX_QUIZZ_WIDTH, sizeRatioToMaxWidth),
    quizzPadding: isPreview
      ? FIRST_SLIDE_PREVIEW_QUIZZ_PADDING
      : transformSize(FIRST_SLIDE_MAX_QUIZZ_PADDING, sizeRatioToMaxWidth),
    codeWrapperWidth: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_WIDTH
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_WIDTH, sizeRatioToMaxWidth),
    codeWrapperHeight: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_HEIGHT
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_HEIGHT, sizeRatioToMaxWidth),
    codeWrapperPadding: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_PADDING
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_PADDING, sizeRatioToMaxWidth),
    codeWrapperMarginLeft: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_MARGIN_LEFT
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_MARGIN_LEFT, sizeRatioToMaxWidth),
    codeWrapperCodeFontSize: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_CODE_FONT_SIZE
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_CODE_FONT_SIZE, sizeRatioToMaxWidth),
    codeWrapperTextFontSize: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_TEXT_FONT_SIZE
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_TEXT_FONT_SIZE, sizeRatioToMaxWidth),
    codeWrapperUrlFontSize: isPreview
      ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_URL_FONT_SIZE
      : transformSize(FIRST_SLIDE_MAX_CODE_WRAPPER_URL_FONT_SIZE, sizeRatioToMaxWidth),
    qrCodeSize: isPreview
      ? FIRST_SLIDE_MAX_QR_CODE_SIZE
      : transformSize(FIRST_SLIDE_MAX_QR_CODE_SIZE, sizeRatioToMaxWidth),
    buttonIconSize: transformSize(FIRST_SLIDE_MAX_BUTTON_ICON_SIZE, sizeRatioToMaxWidth),
    textInfoFontSize: transformSize(FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE, sizeRatioToMaxWidth),
  };
};
