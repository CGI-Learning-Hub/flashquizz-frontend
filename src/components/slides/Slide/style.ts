import { Box, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { PaperStyledProps, QuestionIconContainerProps } from "./types";

export const PaperStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "padding",
})<PaperStyledProps>(({ theme, padding }) => ({
  display: "flex",
  gap: "5%",
  flexDirection: "column",
  padding: padding,
  width: "100%",
  height: "100%",
  aspectRatio: "16 / 9",
  position: "relative",
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
}));

export const QuestionIconContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "iconSize",
})<QuestionIconContainerProps>(({ iconSize }) => ({
  ".MuiSvgIcon-root": {
    fontSize: iconSize,
    display: "block",
  },
  width: iconSize,
  height: iconSize,
}));

export const fileStyle: SxProps = {
  width: "60%",
  height: "auto",
  maxHeight: "100%",
};
