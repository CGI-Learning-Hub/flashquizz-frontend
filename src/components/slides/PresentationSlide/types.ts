import { ReactNode } from "react";

export interface PresentationSlideProps {
  children: ReactNode;
}

export interface PresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
}
