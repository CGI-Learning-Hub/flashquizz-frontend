import { HexaColor } from "@cgi-learning-hub/ui";

export interface IPlayerPseudoProps {
  logout: () => void;
  isMobile: boolean;
  handleAccess: (pseudo: string, color: HexaColor) => void;
}

export interface IPlayerPseudoContainerProps {
  isMobile: boolean;
}
