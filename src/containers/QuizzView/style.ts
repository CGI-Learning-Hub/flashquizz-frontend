import { Box, styled } from "@cgi-learning-hub/ui";
import { SxProps } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  maxWidth: Breakpoints.LARGE,
  height: "calc(100vh - 4rem)",
};

export const quizzViewContainerStyle: SxProps = {
  display: "flex",
  flex: "1",
  overflowY: "hidden",
  padding: ".5rem .5rem 0 .5rem",
};

export const SlideContainerWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "isSmallestScreen",
})<{ isSmallestScreen: boolean }>(({ isSmallestScreen }) => ({
  flex: 1,
  display: "flex",
  flexDirection: isSmallestScreen ? "column" : "row",
}));
