import { Dispatch, SetStateAction } from "react";

export interface IPlayerAccessProps {
  isMobile: boolean;
  setAccess: Dispatch<SetStateAction<boolean>>;
}
