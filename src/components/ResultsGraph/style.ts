import { Box, Divider, SxProps, styled } from "@cgi-learning-hub/ui";
import { motion } from "framer-motion";

import { IStyledGraphItemProps, IStyledGraphProps } from "./types";

export const CustomDivider = styled(Divider, {
  shouldForwardProp: prop => !["normalizedResultsCount"].includes(prop as string),
})<{ normalizedResultsCount: number }>(({ theme, normalizedResultsCount }) => ({
  width: "100%",
  borderWidth: "0.1cqw",
  maxWidth: normalizedResultsCount > 4 ? "100%" : `${normalizedResultsCount * 13}cqw`,
  marginTop: "0.1cqw",
  marginBottom: "0.6cqw",
  borderColor: theme.palette.grey.darker,
  marginInline: "auto",
}));

export const ColorBlocksSection = styled(Box, {
  shouldForwardProp: prop => !["fewResponses"].includes(prop as string),
})<IStyledGraphProps>(({ fewResponses }) => ({
  display: "flex",
  justifyContent: fewResponses ? "center" : "space-between",
  alignItems: "flex-end",
  width: "100%",
  flex: "1 1 auto",
  gap: fewResponses ? "1.4cqw" : "0.7cqw",
  maxWidth: fewResponses ? "80%" : "100%",
  minHeight: "50px",
}));

export const LabelsSection = styled(Box, {
  shouldForwardProp: prop => !["fewResponses"].includes(prop as string),
})<IStyledGraphItemProps>(({ fewResponses }) => ({
  display: "flex",
  justifyContent: fewResponses ? "center" : "space-between",
  width: "100%",
  gap: fewResponses ? "1.4cqw" : "0.7cqw",
  height: "95cq",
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

export const resultsGraphStyle: SxProps = {
  width: "100%",
  overflow: "hidden",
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
