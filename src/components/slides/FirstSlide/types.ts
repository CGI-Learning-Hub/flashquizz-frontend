export interface FirstSlideProps {
  title?: string;
  isPreview?: boolean;
  isPresentation?: boolean;
}

export interface PaperStyledProps {
  isFullWidth: boolean;
  padding?: number;
}

export interface CodeWrapperProps {
  width: number;
  height: number;
  padding: number;
  marginLeft: number;
}

export interface AllTransformedSizes {
  slidePadding: number;
  logoSize: number;
  flashQuizzFontSize: number;
  quizzFontSize: number;
  quizzWidth: number;
  quizzPadding: number;
  codeWrapperWidth: number;
  codeWrapperHeight: number;
  codeWrapperPadding: number;
  codeWrapperMarginLeft: number;
  codeWrapperCodeFontSize: number;
  codeWrapperTextFontSize: number;
  codeWrapperUrlFontSize: number;
  textInfoFontSize: number;
  qrCodeSize: number;
  buttonIconSize: number;
}
