import { Paper, styled } from "@cgi-learning-hub/ui";

import { PaperStyledProps } from "../Slide/types";

export const PaperPresentationStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "padding",
})<PaperStyledProps>(({ theme, padding }) => ({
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
