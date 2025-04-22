import { ReactNode } from "react";

export interface IPresentationSlideProps {
  children: ReactNode;
  header?: boolean;
}

export interface IPresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  slidePadding: number;
}
