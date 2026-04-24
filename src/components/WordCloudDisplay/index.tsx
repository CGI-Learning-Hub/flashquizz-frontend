import { Box } from "@cgi-learning-hub/ui";
import { FC, useCallback, useEffect, useRef } from "react";
import WordCloud from "react-d3-cloud";

import { ColorPalette } from "@/core/enum/colorPalette";
import { useEnvironment } from "@/providers/EnvironmentProvider";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const prevWordsRef = useRef<Set<string>>(new Set());
  const { colorPaletteValues } = useEnvironment();

  const fontSize = useCallback(
    (word: { value: number; text: string }) => {
      const base = Math.log2(word.value + 1) * 20 + 14;
      const max = (cloudWidth * 0.9) / (word.text.length * 0.6);
      return Math.min(base, max);
    },
    [cloudWidth],
  );

  const paletteValues = colorPaletteValues[palette];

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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const timer = setTimeout(() => {
      const textEls = container.querySelectorAll<SVGTextElement>("svg text");

      textEls.forEach(el => {
        const text = el.textContent;

        if (!prevWordsRef.current.has(text)) {
          el.style.opacity = "0";
          el.style.transition = "none";

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
              el.style.opacity = "1";
            });
          });
        } else {
          el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        }
      });

      prevWordsRef.current = new Set(Array.from(textEls).map(el => el.textContent));
    }, 50);

    return () => {
      clearTimeout(timer);
    };
  }, [words]);

  return (
    <Box ref={containerRef} sx={{ width: "100%", flex: 1, "& svg": { width: "100%", height: "100%" } }}>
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
