import { Paper, styled } from "@cgi-learning-hub/ui";

import { IPaperStyledProps } from "../Slide/types";

export const PaperPresentationStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "padding",
})<IPaperStyledProps>(({ theme, padding }) => ({
  display: "flex",
  flexDirection: "column",
  padding: padding,
  width: "100%",
  height: "100%",
  backgroundColor: theme.palette.background.paper,
  boxSizing: "border-box",
}));
