import { Box, Divider, SxProps, styled } from "@cgi-learning-hub/ui";
import { motion } from "framer-motion";

import { IIconCheckWrapperProps, IStyledGraphItemProps, IStyledGraphProps } from "./types";

export const ResultsGraphWrapper = styled(Box, {
  shouldForwardProp: prop => !["fewResponses", "maxHeight"].includes(prop as string),
})<IStyledGraphProps>(({ fewResponses, maxHeight }) => ({
  display: "flex",
  justifyContent: fewResponses ? "center" : "space-between",
  alignItems: "flex-end",
  height: maxHeight,
  gap: fewResponses ? 6 : 4,
  width: "100%",
  position: "relative",
  minHeight: "50px",
  flex: "1 1 auto",
  overflow: "hidden",
  boxSizing: "border-box",
  mx: fewResponses ? "auto" : 0,
  maxWidth: fewResponses ? "80%" : "100%",
}));

export const CustomDivider = styled(Divider, {
  shouldForwardProp: prop =>
    !["borderWidth", "dividerMargin", "normalizedResultsCount", "graphGap"].includes(prop as string),
})<{ borderWidth?: number; dividerMargin?: number; normalizedResultsCount: number; graphGap: number }>(
  ({ theme, borderWidth = 2, dividerMargin = 1.5, normalizedResultsCount, graphGap }) => ({
    width: "100%",
    maxWidth:
      normalizedResultsCount > 4
        ? "100%"
        : `calc(${normalizedResultsCount * 12.5}% + ${graphGap * (normalizedResultsCount - 1) * 2}px)`,
    marginTop: dividerMargin,
    marginBottom: dividerMargin * 3,
    borderBottomWidth: borderWidth,
    borderColor: theme.palette.grey.darker,
    marginInline: "auto",
  }),
);

export const ColorBlocksSection = styled(Box, {
  shouldForwardProp: prop => !["fewResponses", "graphGap"].includes(prop as string),
})<IStyledGraphProps>(({ fewResponses, graphGap }) => ({
  display: "flex",
  justifyContent: fewResponses ? "center" : "space-between",
  alignItems: "flex-end",
  width: "100%",
  flex: "1 1 auto",
  gap: fewResponses ? graphGap * 2 : graphGap,
  maxWidth: fewResponses ? "80%" : "100%",
  minHeight: "50px",
}));

export const LabelsSection = styled(Box, {
  shouldForwardProp: prop => !["fewResponses", "paddingBottom", "graphGap"].includes(prop as string),
})<IStyledGraphItemProps>(({ fewResponses, paddingBottom, graphGap }) => ({
  display: "flex",
  justifyContent: fewResponses ? "center" : "space-between",
  width: "100%",
  gap: fewResponses ? graphGap * 2 : graphGap,
  height: `${paddingBottom}em`,
  marginInline: fewResponses ? "auto" : 0,
  maxWidth: fewResponses ? "80%" : "100%",
}));

export const ResultsGraphItem = styled(Box, {
  shouldForwardProp: prop => !["fewResponses"].includes(prop as string),
})<{ fewResponses?: boolean }>(({ fewResponses }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  flex: 1,
  minWidth: fewResponses ? "80px" : 0,
  maxWidth: fewResponses ? "160px" : "100%",
  justifyContent: "flex-end",
  height: "100%",
  position: "relative",
}));

export const ResultBar = styled(motion.div, {
  shouldForwardProp: prop => !["backgroundColor", "count"].includes(prop as string),
})<{ backgroundColor: string; count: number }>(({ backgroundColor, count }) => ({
  width: "100%",
  backgroundColor,
  borderRadius: "6px",
  transition: "height 0.5s ease-in-out",
  opacity: count > 0 ? 1 : 0.3,
}));

export const IconCheckWrapper = styled(Box, {
  shouldForwardProp: prop => !["iconSize"].includes(prop as string),
})<IIconCheckWrapperProps>(({ theme, iconSize }) => ({
  width: iconSize,
  height: iconSize,
  borderRadius: "50%",
  backgroundColor: theme.palette.common.white,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  mb: 0.5,
  color: theme.palette.success.main,
}));

export const resultsGraphStyle: SxProps = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  overflow: "hidden",
  position: "relative",
};

export const TextLabelWrapper = styled(Box, {
  shouldForwardProp: prop => !["fewResponses"].includes(prop as string),
})<{ fewResponses?: boolean }>(({ fewResponses }) => ({
  flex: 1,
  minWidth: fewResponses ? "80px" : 0,
  maxWidth: fewResponses ? "160px" : "100%",
  display: "flex",
  justifyContent: "center",
  position: "relative",
}));

export const textLabelStyle: SxProps = {
  overflow: "hidden",
  width: "100%",
  height: "3.6em",
  display: "-webkit-box",
  WebkitLineClamp: 3,
  WebkitBoxOrient: "vertical",
  lineHeight: "1.2em",
  textOverflow: "ellipsis",
  wordBreak: "break-word",
};
