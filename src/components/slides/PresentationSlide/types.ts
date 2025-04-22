import { ReactNode } from "react";

export interface PresentationSlideProps {
  children: ReactNode;
  header?: boolean;
}

export interface PresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  slidePadding: number;
}
