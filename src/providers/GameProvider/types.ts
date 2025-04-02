import { ReactNode } from "react";

export interface GameProviderProps {
  children: ReactNode;
}

export interface GameProviderContextType {
  isAuthor: boolean;
  setIsAuthor: (isAuthor: boolean) => void;
  isStarted: boolean;
  setIsStarted: (isStarted: boolean) => void;
}
