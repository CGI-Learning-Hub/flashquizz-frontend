import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

export const HeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "gap",
})<{ gap: number }>(({ gap }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  height: "auto",
  flex: 1,
  maxWidth: "70%",
  minWidth: 0,
  overflow: "hidden",
  width: "65%",
  gap: gap,
}));

export const slideHeaderTitleStyle: SxProps = {
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flexShrink: 1,
  flexGrow: 0,
  width: "85%",
  display: "block",
  maxHeight: "100%",
};

export const slideHeaderPlayerStyle: SxProps = {
  display: "flex",
  justifyContent: "flex-end",
  flexShrink: 0,
  marginLeft: 2,
};

export const slideResultsGraphContainerStyle: SxProps = {
  width: "100%",
  position: "absolute",
  bottom: "15%",
  overflow: "hidden",
  display: "flex",
  justifyContent: "center",
  marginInline: "auto",
};

export const slideResponsesCountStyle: SxProps = {
  transform: "translateX(-50%)",
  width: "80%",
  textAlign: "center",
  color: "text.secondary",
  position: "absolute",
};

export const ScaledButtonContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "scale",
})<{ scale: number }>(({ scale }) => ({
  position: "absolute",
  bottom: 0,
  right: 0,
  margin: "0 auto",
  width: "fit-content",
  transform: `scale(${Math.min(scale, 2)})`,
  transformOrigin: "bottom right",
}));
