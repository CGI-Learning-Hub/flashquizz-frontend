import { ReactNode } from "react";

export interface IPresentationSlideProps {
  children: ReactNode;
  header?: boolean;
  middleText?: string;
  middleTextFontSize?: number;
}

export interface IPresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  slidePadding: number;
}
