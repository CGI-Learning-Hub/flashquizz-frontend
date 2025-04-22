import { Dispatch, SetStateAction } from "react";

export interface IPlayerPseudoProps {
  logout: () => void;
  setAccessQuiz: Dispatch<SetStateAction<boolean>>;
  isMobile: boolean;
}
