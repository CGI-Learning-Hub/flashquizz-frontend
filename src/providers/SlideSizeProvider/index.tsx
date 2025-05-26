import { FC, createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";

import {
  FIRST_SLIDE_MAX_CODE_WRAPPER_CODE_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_HEIGHT,
  FIRST_SLIDE_MAX_CODE_WRAPPER_PADDING,
  FIRST_SLIDE_MAX_CODE_WRAPPER_TEXT_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_URL_FONT_SIZE,
  FIRST_SLIDE_MAX_CODE_WRAPPER_WIDTH,
  FIRST_SLIDE_MAX_FLASH_QUIZZ_FONT_SIZE,
  FIRST_SLIDE_MAX_LOGO_SIZE,
  FIRST_SLIDE_MAX_QR_CODE_SIZE,
  FIRST_SLIDE_MAX_QUIZZ_FONT_SIZE,
  FIRST_SLIDE_MAX_QUIZZ_PADDING,
  FIRST_SLIDE_MAX_QUIZZ_WIDTH,
  FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_CODE_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_HEIGHT,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_PADDING,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_TEXT_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_URL_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_CODE_WRAPPER_WIDTH,
  FIRST_SLIDE_PREVIEW_FLASH_QUIZZ_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_LOGO_SIZE,
  FIRST_SLIDE_PREVIEW_QUIZZ_FONT_SIZE,
  FIRST_SLIDE_PREVIEW_QUIZZ_PADDING,
  FIRST_SLIDE_PREVIEW_QUIZZ_WIDTH,
  PRESENTATION_SLIDE_CLASSEMENT_BORDER_LEFT,
  PRESENTATION_SLIDE_CLASSEMENT_BORDER_RADIUS,
  PRESENTATION_SLIDE_CLASSEMENT_GAP,
  PRESENTATION_SLIDE_CLASSEMENT_ICON_SIZE,
  PRESENTATION_SLIDE_CLASSEMENT_PADDING,
  PRESENTATION_SLIDE_CLASSEMENT_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_END_GAP,
  PRESENTATION_SLIDE_END_SUBTEXT_FONT_SIZE,
  PRESENTATION_SLIDE_GRAPH_DIVIDER_MARGIN,
  PRESENTATION_SLIDE_GRAPH_DIVIDER_WIDTH,
  PRESENTATION_SLIDE_GRAPH_GAP,
  PRESENTATION_SLIDE_GRAPH_ICON_SIZE,
  PRESENTATION_SLIDE_GRAPH_LABEL_FONT_SIZE,
  PRESENTATION_SLIDE_GRAPH_PADDING_BOTTOM,
  PRESENTATION_SLIDE_GRAPH_VALUES_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_MIDDLETEXT_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE,
  PRESENTATION_SLIDE_IMAGE_HEIGHT,
  PRESENTATION_SLIDE_LOGO_SIZE,
  PRESENTATION_SLIDE_PODIUM_GAP,
  PRESENTATION_SLIDE_PODIUM_HEIGHT,
  PRESENTATION_SLIDE_PODIUM_ICON_SIZE,
  PRESENTATION_SLIDE_PODIUM_NUMBER_FONT_SIZE,
  PRESENTATION_SLIDE_PODIUM_PADDING,
  PRESENTATION_SLIDE_PODIUM_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_QUESTION_ICON_SIZE,
  PRESENTATION_SLIDE_TEXT_FONT_SIZE,
  PRESENTATION_SLIDE_TIMER_SIZE,
  PRESENTATION_SLIDE_TIMER_STROKE_WIDTH,
  PRESENTATION_SLIDE_TITLE_FONT_SIZE,
  SLIDE_MAX_HEIGHT,
  SLIDE_MAX_PADDING,
  SLIDE_MAX_QUESTION_FONT_SIZE,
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
  SLIDE_RATIO,
} from "./const";
import { ISlideSizeProviderContextType, ISlideSizeProviderProps } from "./types";

export const transformSize = (baseSize: number, ratio: number): number => {
  return Math.max(Math.round(baseSize * ratio), 1);
};

const SlideSizeContext = createContext<ISlideSizeProviderContextType | null>(null);

export const useSlideSize = (): ISlideSizeProviderContextType => {
  const context = useContext(SlideSizeContext);
  if (!context) {
    throw new Error("useSlideSize must be used within a SlideSizeProvider");
  }
  return context;
};

export const SlideSizeProvider: FC<ISlideSizeProviderProps> = ({ children, id: providedId, isPreview = false }) => {
  const id = useMemo(() => providedId || crypto.randomUUID(), [providedId]);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isInitialized, setIsInitialized] = useState(false);

  const getInitialDimensions = () => {
    if (typeof window !== "undefined") {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const estimatedWidth = Math.min(vw * 0.8, SLIDE_MAX_WIDTH);
      const estimatedHeight = Math.min(vh * 0.8, SLIDE_MAX_HEIGHT);

      return { width: estimatedWidth, height: estimatedHeight };
    }
    return { width: SLIDE_MAX_WIDTH, height: SLIDE_MAX_HEIGHT };
  };

  const initialDimensions = useMemo(() => getInitialDimensions(), []);

  const [parentWidth, setParentWidth] = useState<number>(initialDimensions.width);
  const [parentHeight, setParentHeight] = useState<number>(initialDimensions.height);
  const [sizeRatio, setSizeRatio] = useState<number>(() => {
    return Math.min(initialDimensions.width / SLIDE_MAX_WIDTH, initialDimensions.height / SLIDE_MAX_HEIGHT);
  });
  const [isFullWidth, setIsFullWidth] = useState<boolean>(() => {
    return initialDimensions.width / initialDimensions.height < SLIDE_RATIO;
  });

  useLayoutEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;

        if (clientWidth && clientHeight) {
          setParentWidth(clientWidth);
          setParentHeight(clientHeight);

          const ratio = Math.min(clientWidth / SLIDE_MAX_WIDTH, clientHeight / SLIDE_MAX_HEIGHT);
          setSizeRatio(ratio);
          setIsFullWidth(clientWidth / clientHeight < SLIDE_RATIO);

          if (!isInitialized) {
            setIsInitialized(true);
          }
        }
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [isInitialized]);

  const transformSizeWithRatio = (baseSize: number): number => {
    return transformSize(baseSize, sizeRatio);
  };

  const value = useMemo<ISlideSizeProviderContextType>(
    () => ({
      id,
      containerRef,
      parentWidth,
      parentHeight,
      isFullWidth,
      scale: sizeRatio,
      isReady: isInitialized,
      textFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_TEXT_FONT_SIZE),
      questionIconSize: isPreview
        ? SLIDE_PREVIEW_QUESTION_ICON_SIZE
        : transformSizeWithRatio(PRESENTATION_SLIDE_QUESTION_ICON_SIZE),
      slideMaxPadding: isPreview ? SLIDE_PREVIEW_PADDING : transformSizeWithRatio(SLIDE_MAX_PADDING),
      slideMinPadding: transformSizeWithRatio(SLIDE_MIN_PADDING),
      timerSize: transformSizeWithRatio(PRESENTATION_SLIDE_TIMER_SIZE),
      timerStrokeWidth: transformSizeWithRatio(PRESENTATION_SLIDE_TIMER_STROKE_WIDTH),
      timerSlideSize: transformSizeWithRatio(SLIDE_MAX_TIMER_SIZE),
      timerSlideStrokeWidth: transformSizeWithRatio(SLIDE_MAX_TIMER_STROKE_WIDTH),
      timerSlideFontSize: transformSizeWithRatio(SLIDE_MAX_TIMER_FONT_SIZE),
      logoSize: transformSizeWithRatio(PRESENTATION_SLIDE_LOGO_SIZE),
      firstSlideLogoSize: isPreview ? FIRST_SLIDE_PREVIEW_LOGO_SIZE : transformSizeWithRatio(FIRST_SLIDE_MAX_LOGO_SIZE),
      firstSlideTitleFontSize: isPreview
        ? FIRST_SLIDE_PREVIEW_FLASH_QUIZZ_FONT_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_FLASH_QUIZZ_FONT_SIZE),
      firstSlideHeaderFontSize: isPreview
        ? FIRST_SLIDE_PREVIEW_QUIZZ_FONT_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_QUIZZ_FONT_SIZE),
      firstSlideTitleWidth: isPreview
        ? FIRST_SLIDE_PREVIEW_QUIZZ_WIDTH
        : transformSizeWithRatio(FIRST_SLIDE_MAX_QUIZZ_WIDTH),
      firstSlidePadding: isPreview
        ? FIRST_SLIDE_PREVIEW_QUIZZ_PADDING
        : transformSizeWithRatio(FIRST_SLIDE_MAX_QUIZZ_PADDING),
      codeWrapperWidth: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_WIDTH
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_WIDTH),
      codeWrapperHeight: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_HEIGHT
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_HEIGHT),
      codeWrapperPadding: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_PADDING
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_PADDING),
      codeWrapperCodeFontSize: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_CODE_FONT_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_CODE_FONT_SIZE),
      codeWrapperTextFontSize: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_TEXT_FONT_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_TEXT_FONT_SIZE),
      codeWrapperUrlFontSize: isPreview
        ? FIRST_SLIDE_PREVIEW_CODE_WRAPPER_URL_FONT_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_CODE_WRAPPER_URL_FONT_SIZE),
      firstSlideTextInfoFontSize: transformSizeWithRatio(FIRST_SLIDE_MAX_TEXT_INFO_FONT_SIZE),
      firstSlideQrCodeSize: isPreview
        ? FIRST_SLIDE_MAX_QR_CODE_SIZE
        : transformSizeWithRatio(FIRST_SLIDE_MAX_QR_CODE_SIZE),
      headerTitleFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_HEADER_TITLE_FONT_SIZE),
      headerTextFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_HEADER_TEXT_FONT_SIZE),
      titleFontSize: isPreview
        ? SLIDE_PREVIEW_TITLE_FONT_SIZE
        : transformSizeWithRatio(PRESENTATION_SLIDE_TITLE_FONT_SIZE),
      questionFontSize: isPreview
        ? SLIDE_PREVIEW_QUESTION_FONT_SIZE
        : transformSizeWithRatio(SLIDE_MAX_QUESTION_FONT_SIZE),
      questionTextFontSize: isPreview
        ? SLIDE_PREVIEW_QUESTION_TEXT_FONT_SIZE
        : transformSizeWithRatio(PRESENTATION_SLIDE_TEXT_FONT_SIZE),
      graphGap: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_GAP),
      graphLabelFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_LABEL_FONT_SIZE),
      graphValuesFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_VALUES_FONT_SIZE),
      graphPaddingBottom: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_PADDING_BOTTOM),
      graphIconSize: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_ICON_SIZE),
      graphDividerWidth: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_DIVIDER_WIDTH),
      graphDividerMargin: transformSizeWithRatio(PRESENTATION_SLIDE_GRAPH_DIVIDER_MARGIN),
      subTextFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_END_SUBTEXT_FONT_SIZE),
      slideGap: transformSizeWithRatio(PRESENTATION_SLIDE_END_GAP),
      middleTextFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_HEADER_MIDDLETEXT_FONT_SIZE),
      podiumTextFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_TEXT_FONT_SIZE),
      podiumNumberFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_NUMBER_FONT_SIZE),
      podiumHeight: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_HEIGHT),
      podiumIconSize: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_ICON_SIZE),
      podiumPadding: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_PADDING),
      podiumGap: transformSizeWithRatio(PRESENTATION_SLIDE_PODIUM_GAP),
      podiumBorderLeftSize: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_BORDER_LEFT),
      listItemTextFontSize: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_TEXT_FONT_SIZE),
      listItemIconSize: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_ICON_SIZE),
      listItemPadding: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_PADDING),
      listItemBorderRadius: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_BORDER_RADIUS),
      listItemGap: transformSizeWithRatio(PRESENTATION_SLIDE_CLASSEMENT_GAP),
      imageHeight: transformSizeWithRatio(PRESENTATION_SLIDE_IMAGE_HEIGHT),
    }),
    [id, containerRef, parentWidth, parentHeight, sizeRatio, isFullWidth, isInitialized, isPreview],
  );

  return (
    <SlideSizeContext.Provider value={value}>
      <div
        ref={containerRef}
        data-slide-id={id}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          opacity: isInitialized ? 1 : 0,
          transition: isInitialized ? "opacity 0.1s ease-in" : "none",
        }}>
        {children}
      </div>
    </SlideSizeContext.Provider>
  );
};

export const useSlideReady = () => {
  const { isReady } = useSlideSize();
  return isReady;
};
