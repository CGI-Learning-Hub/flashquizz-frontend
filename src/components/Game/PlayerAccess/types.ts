import { Dispatch, SetStateAction } from "react";

export interface PlayerAccessProps {
  isMobile: boolean;
  setAccess: Dispatch<SetStateAction<boolean>>;
}
