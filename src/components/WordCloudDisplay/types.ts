import { ColorPalette } from "@/core/enum/colorPalette";

export interface WordCloudDisplayProps {
  words: { text: string; value: number }[];
  cloudWidth?: number;
  cloudHeight?: number;
  random?: () => number;
  palette?: ColorPalette;
  padding?: number;
}
