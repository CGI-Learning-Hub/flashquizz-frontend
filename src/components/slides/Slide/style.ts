import { Button, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { IPaperStyledProps } from "./types";

export const PaperStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "padding",
})<IPaperStyledProps>(({ theme, padding }) => ({
  display: "flex",
  flexDirection: "column",
  padding: padding,
  width: "100%",
  height: "100%",
  aspectRatio: "16 / 9",
  position: "relative",
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
  justifyContent: "space-between",
}));

export const StyledButton = styled(Button)({
  minWidth: "4.4cqw",
  minHeight: "2.6cqw",
  padding: "0.4cqw 1.1cqw",
  fontSize: "1cqw",
  "& .MuiButton-startIcon svg": {
    fontSize: "1cqw",
  },
});

export const slideHeaderTitleStyle: SxProps = {
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flexShrink: 1,
  flexGrow: 0,
  width: "80%",
  display: "block",
  maxHeight: "100%",
};
