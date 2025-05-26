import { Box, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const AllSlidesPaper = styled(Paper, {
  shouldForwardProp: prop => prop !== "isSmallestScreen",
})<{ isSmallestScreen: boolean }>(({ isSmallestScreen }) => ({
  display: "flex",
  flexDirection: "column",
  width: isSmallestScreen ? "100%" : "17.7rem",
  minWidth: isSmallestScreen ? "100%" : "17.7rem",
  alignItems: "center",
  maxHeight: "100%",
  flexShrink: "1",
  overflowY: "auto",
  paddingLeft: "1rem",
  scrollbarGutter: "stable",
}));

export const buttonStyle: SxProps = {
  marginTop: "1rem",
  marginBottom: "1rem",
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const listStyle: SxProps = {
  listStyleType: "none",
  margin: "0",
  padding: "0",
};

export const SlideIconWrapper = styled(Box)(({ theme }) => ({
  color: theme.palette.secondary.main,
  position: "absolute",
  top: "0.5rem",
  left: "0.5rem",
  ".MuiSvgIcon-root": {
    fontSize: "1.5rem",
  },
}));

export const boxNumberAndSlide: SxProps = {
  display: "flex",
  position: "relative",
};

export const numberStyle: SxProps = {
  marginTop: "1rem",
  width: "2.5rem",
  textAlign: "center",
  position: "absolute",
  top: "0rem",
  left: "-2.2rem",
};
