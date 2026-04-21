import { Box } from "@cgi-learning-hub/ui";
import { FC, useCallback, useRef } from "react";
import WordCloud from "react-d3-cloud";

import { COLOR_PALETTE_VALUES, ColorPalette } from "@/core/enum/colorPalette";

import { WordCloudDisplayProps } from "./types";

export const WordCloudDisplay: FC<WordCloudDisplayProps> = ({
  words,
  cloudWidth = 800,
  cloudHeight = 310,
  padding = 7,
  random = Math.random,
  palette = ColorPalette.PALETTE_1,
}) => {
  const wordColorMapRef = useRef<Map<string, string>>(new Map());
  const fontSize = useCallback(
    (word: { value: number; text: string }) => {
      const base = Math.log2(word.value + 1) * 20 + 14;
      const max = (cloudWidth * 0.9) / (word.text.length * 0.6);
      return Math.min(base, max);
    },
    [cloudWidth],
  );
  const paletteValues = COLOR_PALETTE_VALUES[palette];

  const fill = useCallback(
    (word: { text: string }) => {
      if (!wordColorMapRef.current.has(word.text)) {
        const index = wordColorMapRef.current.size;
        wordColorMapRef.current.set(word.text, paletteValues[index % paletteValues.length]);
      }
      return wordColorMapRef.current.get(word.text) ?? paletteValues[0];
    },
    [paletteValues],
  );
  return (
    <Box sx={{ width: "100%", flex: 1, "& svg": { width: "100%", height: "100%" } }}>
      <WordCloud
        data={words}
        width={cloudWidth}
        height={cloudHeight}
        font="Roboto"
        fontSize={fontSize}
        rotate={0}
        padding={padding}
        random={random}
        fill={fill}
      />
    </Box>
  );
};
