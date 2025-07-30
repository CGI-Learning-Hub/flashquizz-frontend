import { Theme } from "@/core/types";

export interface IEnvironment {
  theme: Theme;
  maxSizeFile: string;
  transitionTime: string;
  countdownPlayer: string;
  logo?: string | null;
  headerColor?: string | null;
  logoutURL?: string | null;
  apiServerWs?: string;
}
