import { Theme } from "@cgi-learning-hub/ui";

import { BarColors } from "@/core/const";

export const colorMap: Record<string, string> = {
  A: BarColors[0],
  B: BarColors[1],
  C: BarColors[2],
  D: BarColors[3],
  E: BarColors[4],
  F: BarColors[5],
  G: BarColors[6],
  H: BarColors[7],
};

export const booleanColors = (theme: Theme) => [theme.palette.success.main, theme.palette.error.main];
