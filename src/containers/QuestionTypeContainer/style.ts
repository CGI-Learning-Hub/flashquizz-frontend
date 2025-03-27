import { Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const SelectorQuestionType = styled(Paper, {
  shouldForwardProp: prop => prop !== "isSmallestScreen",
})<{ isSmallestScreen: boolean }>(({ isSmallestScreen }) => ({
  display: "flex",
  flexDirection: isSmallestScreen ? "row" : "column",
  alignItems: "center",
  marginInline: "1rem",
  maxWidth: "5rem",
  height: "fit-content",
  maxHeight: "100%",
  ...(isSmallestScreen && {
    marginBottom: "1rem",
    maxWidth: "100%",
  }),
}));

export const ButtonList = styled("ul", {
  shouldForwardProp: prop => prop !== "isSmallestScreen",
})<{ isSmallestScreen: boolean }>(({ isSmallestScreen }) => ({
  listStyle: "none",
  display: "flex",
  flexDirection: isSmallestScreen ? "row" : "column",
  justifyContent: "space-evenly",
  alignItems: "center",
  height: "100%",
  width: "100%",
  ...(!isSmallestScreen && {
    padding: "1.8rem 0",
    gap: "1rem",
  }),
}));

export const dividerSx: SxProps = {
  width: "60%",
  position: "relative",
  top: "-0.7rem",
  left: "20%",
};
