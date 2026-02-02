import { ReactNode } from "react";

export interface IPresentationSlideProps {
  children: ReactNode;
  header?: boolean;
  middleText?: string;
  quizzTitle?: string;
  gameMembersSize?: number;
}
