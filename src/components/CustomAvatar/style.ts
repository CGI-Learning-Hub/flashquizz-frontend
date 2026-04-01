import { styled } from "@cgi-learning-hub/ui";

import { AvatarSize, ICustomAvatarWrapperProps } from "./types";

export const sizeMap: Record<AvatarSize, number> = {
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
};

export const borderRadiusMap: Record<AvatarSize, string> = {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.25rem",
};

export const CustomAvatarWrapper = styled("img", {
  shouldForwardProp: prop => !["pixelSize", "bgColor", "borderRadiusSize"].includes(prop as string),
})<ICustomAvatarWrapperProps>(({ pixelSize, bgColor, borderRadiusSize }) => ({
  width: pixelSize,
  height: pixelSize,
  borderRadius: borderRadiusSize,
  backgroundColor: bgColor,
  flexShrink: 0,
}));
