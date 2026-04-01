import { EYES_OPTIONS, MOUTH_OPTIONS } from "./utils";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export interface ICustomAvatarProps {
  color: string;
  eyes: EyesOption;
  mouth: MouthOption;
  size?: AvatarSize;
}

export interface ICustomAvatarWrapperProps {
  pixelSize: number;
  bgColor: string;
  borderRadiusSize: string;
}

export type EyesOption = (typeof EYES_OPTIONS)[number];
export type MouthOption = (typeof MOUTH_OPTIONS)[number];
