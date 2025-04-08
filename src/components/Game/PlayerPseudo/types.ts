import { Dispatch, SetStateAction } from "react";

export interface PlayerPseudoProps {
  logOut: () => void;
  setAccessQuiz: Dispatch<SetStateAction<boolean>>;
  isMobile: boolean;
}
