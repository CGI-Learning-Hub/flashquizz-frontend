import { Box, styled } from "@cgi-learning-hub/ui";

export const ScaledButtonContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "scale",
})<{ scale: number }>(({ scale }) => ({
  width: "fit-content",
  transform: `scale(${Math.min(scale, 2)})`,
  transformOrigin: "center",
}));
