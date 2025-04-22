import { ReactNode } from "react";

export interface IHeaderPlayerProps {
  handleLogout: () => void;
  children: ReactNode;
  titleQuiz?: string;
  isMobile?: boolean;
  showAnswers?: boolean;
  //TODO ADD Color pseudo et pseudo name
  //TODOAdd le timer de la question
}
