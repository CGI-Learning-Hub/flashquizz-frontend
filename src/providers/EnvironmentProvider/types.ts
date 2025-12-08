import { Theme } from "@/core/types";

export interface IEnvironment {
  theme: Theme;
  maxSizeFile: string;
  transitionTime: string;
  logo?: string | null;
  headerColor?: string | null;
  logoutURL?: string | null;
  apiServerWs?: string;
  keycloakIssuer?: string;
  keycloakClientId: string | undefined;
  keycloakPostLogoutRedirectUri: string | undefined;
}
