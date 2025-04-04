import { ReactNode } from "react";

export interface GamePresentationHeaderProps {
  handleClick: () => void;
  buttonText: string;
  buttonIcon: ReactNode;
}
