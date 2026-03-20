import { Box, Stack } from "@cgi-learning-hub/ui";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { SlideContainerContextValue, SlideContainerProviderProps } from "./types";

const SlideContainerContext = createContext<SlideContainerContextValue>({
  contentWidth: null,
  contentHeight: null,
  style: { width: "100%", height: "auto" },
  cqwToPx: () => 0,
});

export const useSlideContainer = () => useContext(SlideContainerContext);

export const SlideContainerProvider = ({
  children,
  aspectRatio = 16 / 9,
  HeaderComponent,
  alignItems = "center",
}: SlideContainerProviderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ width: string; height: string }>({
    width: "100%",
    height: "auto",
  });
  const [contentWidth, setContentWidth] = useState<number | null>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const containerRatio = width / height;

      let finalWidth: number;
      let finalHeight: number;

      if (containerRatio > aspectRatio) {
        finalHeight = height;
        finalWidth = height * aspectRatio;
      } else {
        finalWidth = width;
        finalHeight = width / aspectRatio;
      }

      setStyle({ width: `${finalWidth}px`, height: `${finalHeight}px` });
      setContentWidth(finalWidth);
      setContentHeight(finalHeight);
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, [aspectRatio]);

  const cqwToPx = useCallback(
    (cqw: number) => {
      if (!contentWidth) return 0;
      return (cqw / 100) * contentWidth;
    },
    [contentWidth],
  );

  const contextValue = useMemo(
    () => ({
      contentWidth,
      contentHeight,
      style,
      cqwToPx,
    }),
    [contentWidth, contentHeight, style, cqwToPx],
  );

  return (
    <SlideContainerContext.Provider value={contextValue}>
      {HeaderComponent}
      <Stack ref={containerRef} alignItems={alignItems} sx={{ width: "100%", flex: 1, minHeight: 0 }}>
        <Box sx={{ ...style, aspectRatio: "16/9", containerType: "inline-size", position: "relative" }}>{children}</Box>
      </Stack>
    </SlideContainerContext.Provider>
  );
};
