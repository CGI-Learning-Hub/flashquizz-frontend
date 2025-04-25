import { Box, List, ListItem, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const TopCardWrapper = styled(Paper, {
  shouldForwardProp: prop =>
    !["position", "color", "podiumPadding", "borderLeftSize", "borderRadius"].includes(prop as string),
})<{ position: number; color: string; podiumPadding: number; borderLeftSize: number; borderRadius: number }>(
  ({ position, color, podiumPadding, borderLeftSize, borderRadius }) => ({
    padding: podiumPadding,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    height: "100%",
    borderLeft: `${borderLeftSize}px solid ${color}`,
    borderRadius: borderRadius,
    ...(position === 2 && {
      maxHeight: "80%",
    }),
    ...(position === 3 && {
      maxHeight: "65%",
    }),
  }),
);

export const RankItemWrapper = styled(ListItem, {
  shouldForwardProp: prop => !["listItemPadding", "color", "borderLeftSize", "borderRadius"].includes(prop as string),
})<{ listItemPadding: number; color: string; borderLeftSize: number; borderRadius: number }>(
  ({ theme, listItemPadding, color, borderLeftSize, borderRadius }) => ({
    padding: listItemPadding,
    backgroundColor: theme.palette.background.paper,
    borderLeft: `${borderLeftSize}px solid ${color}`,
    borderRadius: borderRadius,
    boxShadow: theme.shadows[3],
  }),
);

export const RankingIndicator = styled(Box, {
  shouldForwardProp: prop => prop !== "direction",
})<{ direction: boolean }>(({ theme, direction }) => ({
  display: "flex",
  alignItems: "center",
  color: direction ? theme.palette.success.main : theme.palette.error.main,
}));

export const classementListWrapperStyle: SxProps = {
  width: "50%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "10px",
};

export const podiumStyle: SxProps = {
  display: "flex",
  flexDirection: "row",
  alignItems: "flex-end",
  justifyContent: "space-between",
  height: "100%",
};

export const otherRankingListStyle: SxProps = {
  overflowY: "auto",
  overflowX: "hidden",
  mt: 2,
};

export const topCardStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  flex: 1,
  height: "100%",
  width: "0%",
};

export const usernameStyle: SxProps = {
  minWidth: "100px",
  overflow: "hidden",
  marginRight: 2,
  flexShrink: 1,
  flexGrow: 1,
};

export const usernameTypographyStyle: SxProps = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  display: "block",
  width: "100%",
};

export const topCardUsernameStyle: SxProps = {
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  WebkitLineClamp: 2,
  textOverflow: "ellipsis",
  lineHeight: 1.2,
  textAlign: "center",
};

export const ListRankingWrapper = styled(List, {
  shouldForwardProp: prop => prop !== "listItemGap",
})<{ listItemGap: number }>(({ listItemGap }) => ({
  padding: 2,
  display: "flex",
  flexDirection: "column",
  gap: `${listItemGap}px`,
}));
