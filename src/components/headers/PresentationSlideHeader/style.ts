import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

export const headerWrapperStyle: SxProps = {
  display: "flex",
  alignItems: "start",
  width: "100%",
  justifyContent: "space-between",
};

export const LeftContent = styled(Box, {
  shouldForwardProp: prop => prop !== "hasMiddleText" && prop !== "gap",
})<{ hasMiddleText: boolean; gap: number }>(({ hasMiddleText, gap }) => ({
  display: "flex",
  alignItems: "center",
  gap: gap,
  minWidth: 0,
  flex: hasMiddleText ? 2 : 4,
}));

export const middleContentStyle: SxProps = {
  flex: 1,
  textAlign: "center",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0,
};

export const RightContent = styled(Box, {
  shouldForwardProp: prop => prop !== "hasMiddleText",
})<{ hasMiddleText: boolean }>(({ hasMiddleText }) => ({
  textAlign: "right",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0,
  flex: 2,
}));
