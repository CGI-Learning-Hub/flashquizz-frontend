import { Box, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { IPaperStyledProps, QuestionIconContainerProps } from "./types";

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
  width: "70%",
  maxHeight: "80%",
  objectFit: "contain",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
};

export const HeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "gap",
})<{ gap: number }>(({ gap }) => ({
  display: "flex",
  gap: gap,
  flexDirection: "row",
  alignItems: "center",
  height: "fit-content",
}));

export const slideQuestionBoxStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  alignContent: "center",
  justifyContent: "space-evenly",
  gap: "2%",
  height: "100%",
};

export const slideContentBoxStyle: SxProps = {
  width: "100%",
  maxHeight: "90%",
  display: "flex",
  justifyContent: "center",
  flex: 1,
  position: "relative",
};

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

export const ScaledButtonContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "scale",
})<{ scale: number; padding: number }>(({ scale, padding }) => ({
  position: "absolute",
  padding: 0,
  bottom: padding,
  right: padding,
  margin: "2px",
  width: "fit-content",
  transform: `scale(${Math.min(scale, 2)})`,
  transformOrigin: "bottom right",
}));
