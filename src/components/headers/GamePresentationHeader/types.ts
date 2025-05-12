import { ReactNode } from "react";

export interface IGamePresentationHeaderProps {
  handleClick: () => void;
  buttonText: string;
  buttonIcon: ReactNode;
  width?: number;
}
