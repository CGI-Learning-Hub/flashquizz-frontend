import { ReactNode } from "react";

export interface ISlideSizeProviderContextType {
  containerRef: React.RefObject<HTMLDivElement>;
  isFullWidth: boolean;
  parentWidth: number;
  parentHeight: number;
  scale: number;
  textFontSize: number;
  slideMaxPadding: number;
  slideMinPadding: number;
  timerSize: number;
  timerStrokeWidth: number;
  timerSlideSize: number;
  timerSlideStrokeWidth: number;
  timerSlideFontSize: number;
  logoSize: number;
  firstSlideLogoSize: number;
  firstSlideTitleFontSize: number;
  firstSlideHeaderFontSize: number;
  firstSlideTitleWidth: number;
  firstSlidePadding: number;
  codeWrapperWidth: number;
  codeWrapperHeight: number;
  codeWrapperPadding: number;
  codeWrapperMarginLeft: number;
  codeWrapperCodeFontSize: number;
  codeWrapperTextFontSize: number;
  codeWrapperUrlFontSize: number;
  firstSlideTextInfoFontSize: number;
  firstSlideQrCodeSize: number;
  firstSlideIconButtonSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  titleFontSize: number;
  questionIconSize: number;
  questionFontSize: number;
  questionTextFontSize: number;
  graphLabelFontSize: number;
  graphValuesFontSize: number;
  graphPaddingBottom: number;
  graphIconSize: number;
  graphDividerWidth: number;
  graphDividerMargin: number;
  subTextFontSize: number;
  slideGap: number;
  middleTextFontSize: number;
  podiumTextFontSize: number;
  podiumNumberFontSize: number;
  podiumHeight: number;
  podiumIconSize: number;
  podiumPadding: number;
  podiumGap: number;
  podiumBorderLeftSize: number;
  listItemTextFontSize: number;
  listItemIconSize: number;
  listItemPadding: number;
  listItemBorderRadius: number;
  listItemGap: number;
}

export interface ISlideSizeProviderProps {
  id?: string;
  isPreview?: boolean;
  isFirstSlide?: boolean;
  children: ReactNode;
}
