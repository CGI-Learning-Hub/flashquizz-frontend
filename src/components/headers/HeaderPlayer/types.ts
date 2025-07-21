import { ReactNode } from "react";

export interface IHeaderPlayerProps {
  handleLogout: () => void;
  children: ReactNode;
  isMobile?: boolean;
  timer?: number;
}
