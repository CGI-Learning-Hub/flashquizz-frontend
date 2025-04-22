import { ReactNode } from "react";

export interface IHomeHeaderProps {
  title: string;
  onMenuClick: () => void;
  onHandleClick: () => void;
  isVisibleButton: boolean;
  onActionClick: () => void;
  buttonText: string;
  separatorIcon?: ReactNode;
  buttonIcon?: ReactNode;
  padding: string;
}

export interface IHomeHeaderWrapperProps {
  padding: string;
}
