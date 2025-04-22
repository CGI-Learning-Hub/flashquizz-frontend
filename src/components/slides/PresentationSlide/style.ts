import { Paper, styled } from "@cgi-learning-hub/ui";

import { IPaperStyledProps } from "../Slide/types";

export const PaperPresentationStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "padding",
})<IPaperStyledProps>(({ theme, padding }) => ({
  display: "flex",
  flexDirection: "column",
  padding: padding,
  width: "100%",
  height: "auto",
  aspectRatio: "16 / 9",
  position: "relative",
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
  boxSizing: "border-box",
}));
