import { Dispatch, ReactNode, SetStateAction } from "react";

export interface PlayerProviderContextType {
  hasAccess: boolean;
  setHasAccess: Dispatch<SetStateAction<boolean>>;
  hasAccessQuiz: boolean;
  setHasAccessQuiz: Dispatch<SetStateAction<boolean>>;
}

export interface PlayerProviderProps {
  children: ReactNode;
}
