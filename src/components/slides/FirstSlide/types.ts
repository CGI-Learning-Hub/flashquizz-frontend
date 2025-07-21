import { IUserGame } from "@/types/model/IUserGame.model";

export interface IFirstSlideProps {
  title?: string;
  isPreview?: boolean;
  isPresentation?: boolean;
  code?: string;
  gameMembers?: IUserGame[];
}

export interface IPaperStyledProps {
  isFullWidth: boolean;
  padding?: number;
}

export interface ICodeWrapperProps {
  width: number;
  height: number;
  padding: number;
  marginLeft: number;
}

export interface IAllTransformedSizes {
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
