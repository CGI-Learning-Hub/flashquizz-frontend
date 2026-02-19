import { ReactNode } from "react";

export interface IHomeHeaderProps {
  children?: ReactNode;
  padding?: string;
  quizTitle?: string;
  onClickHeading: () => void;
  onClickMenu: () => void;
}
