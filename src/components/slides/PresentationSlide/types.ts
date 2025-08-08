import { ReactNode } from "react";

export interface IPresentationSlideProps {
  children: ReactNode;
  header?: boolean;
  middleText?: string;
  middleTextFontSize?: number;
  quizzTitle?: string;
  gameMembersSize?: number;
}

export interface IPresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  slidePadding: number;
}
