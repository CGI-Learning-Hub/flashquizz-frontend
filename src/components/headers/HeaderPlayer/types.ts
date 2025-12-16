import { ReactNode } from "react";

export interface IHeaderPlayerProps {
  questionId?: number;
  handleLogout: () => Promise<void>;
  children: ReactNode;
  isMobile?: boolean;
  timer?: number;
  timerOverride?: number | undefined;
}
