import { ReactNode } from "react";

export interface ISidebarProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}
