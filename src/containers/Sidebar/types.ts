import { ReactNode } from "react";

export interface SidebarProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}
