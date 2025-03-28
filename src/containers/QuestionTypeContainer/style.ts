import { SxProps, styled } from "@cgi-learning-hub/ui";

export const paperStyle: SxProps = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "5rem",
  width: "5rem",
  height: "fit-content",
  "@media (max-width: 950px)": {
    flexDirection: "column",
    width: "100%",
  },
};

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
