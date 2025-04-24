import { ReactNode } from "react";

export interface IHeaderPlayerProps {
  handleLogout: () => void;
  children: ReactNode;
  titleQuiz?: string;
  isMobile?: boolean;
  //TODO ADD Color pseudo et pseudo name
  timer?: number; //TODOAdd le timer de la question
}
