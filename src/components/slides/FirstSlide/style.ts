import { Card, EllipsisWithTooltip, Paper, Stack, styled } from "@cgi-learning-hub/ui";

import { ICodeWrapperProps, IPaperStyledProps } from "./types";

export const PaperStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "isFullWidth" && prop !== "padding",
})<IPaperStyledProps>(({ theme, isFullWidth, padding = 0 }) => ({
  display: "flex",
  padding: padding,
  width: isFullWidth ? "100%" : "auto",
  height: isFullWidth ? "auto" : "100%",
  aspectRatio: "16 / 9",
  position: "relative",
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
}));

export const CodeWrapper = styled(Card, {
  shouldForwardProp: prop => prop !== "width" && prop !== "height" && prop !== "padding" && prop !== "marginLeft",
})<ICodeWrapperProps>(({ width, height, padding, marginLeft }) => ({
  padding: padding,
  marginLeft: marginLeft,
  display: "flex",
  minWidth: width,
  maxWidth: width,
  minHeight: height,
  maxHeight: height,
  flexDirection: "column",
  justifyContent: "flex-end",
}));

export const QuizzTitle = styled(EllipsisWithTooltip)<{ fontSize: number }>(({ fontSize }) => ({
  fontSize: fontSize,
  lineHeight: "1.1",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  paddingLeft: "1rem",
}));

export const TitleWrapper = styled(Stack)<{ paddingLeft: number }>(({ paddingLeft }) => ({
  paddingLeft: paddingLeft,
}));
