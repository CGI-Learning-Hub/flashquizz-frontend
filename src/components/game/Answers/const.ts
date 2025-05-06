import { Theme } from "@cgi-learning-hub/ui";

import { BAR_COLORS } from "@/core/consts/const";

export const colorMap: Record<string, string> = {
  A: BAR_COLORS[0],
  B: BAR_COLORS[1],
  C: BAR_COLORS[2],
  D: BAR_COLORS[3],
  E: BAR_COLORS[4],
  F: BAR_COLORS[5],
  G: BAR_COLORS[6],
  H: BAR_COLORS[7],
};

export const booleanColors = (theme: Theme) => [theme.palette.success.main, theme.palette.error.main];
