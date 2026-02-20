import { Paper, styled } from "@cgi-learning-hub/ui";

import { ISlidePreviewItemProps } from "./types";

export const SlidePreviewItem = styled(Paper, {
  shouldForwardProp: prop => prop !== "isActive",
})<ISlidePreviewItemProps>(({ theme, isActive }) => ({
  marginTop: "1rem",
  width: "13.5rem",
  height: "7.6rem",
  containerType: "inline-size",
  padding: "0.5rem",
  cursor: "pointer",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    border: isActive ? `3px solid ${theme.palette.secondary.main}` : "none",
    borderRadius: "4px",
    pointerEvents: "none",
  },
}));
