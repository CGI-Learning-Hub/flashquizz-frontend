import { ReactNode } from "react";

export interface IPresentationSlideProps {
  children: ReactNode;
  header?: boolean;
  middleText?: string;
  quizzTitle?: string;
  gameMembersSize?: number;
}

export interface IPresentationTransformedSizes {
  logoSize: number;
  headerTitleFontSize: number;
  headerTextFontSize: number;
  slidePadding: number;
}
