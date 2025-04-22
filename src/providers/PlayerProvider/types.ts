import { Dispatch, ReactNode, SetStateAction } from "react";

export interface IPlayerProviderContext {
  hasAccess: boolean;
  setHasAccess: Dispatch<SetStateAction<boolean>>;
  hasAccessQuiz: boolean;
  setHasAccessQuiz: Dispatch<SetStateAction<boolean>>;
}

export interface IPlayerProviderProps {
  children: ReactNode;
}
