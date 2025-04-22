import { Dispatch, SetStateAction } from "react";

export interface PlayerPseudoProps {
  logout: () => void;
  setAccessQuiz: Dispatch<SetStateAction<boolean>>;
  isMobile: boolean;
}
