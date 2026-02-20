import { PaletteColor, Theme } from "@cgi-learning-hub/ui";

export const getThemeColor = (theme: Theme, colorPath?: string | null) => {
  const defaultColor = theme.palette.primary.darker ?? theme.palette.primary.dark;
  if (!colorPath) {
    return defaultColor;
  }
  const colorPathParts = colorPath.split(".");

  if (colorPathParts.length === 1) {
    return defaultColor;
  }
  const colorGroup = colorPathParts[0];

  if (!(colorGroup in theme.palette)) {
    return defaultColor;
  }

  const colorShade = colorPathParts[1];
  const group = theme.palette[colorGroup as keyof typeof theme.palette] as PaletteColor;
  if (!(colorShade in group)) {
    return defaultColor;
  }

  return group[colorShade as keyof PaletteColor] ?? defaultColor;
};
