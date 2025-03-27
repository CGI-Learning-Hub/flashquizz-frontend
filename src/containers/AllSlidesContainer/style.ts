import { Box, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const AllSlidesPaper = styled(Paper, {
  shouldForwardProp: prop => prop !== "isSmallestScreen",
})<{ isSmallestScreen: boolean }>(({ isSmallestScreen }) => ({
  display: "flex",
  flexDirection: "column",
  width: isSmallestScreen ? "100%" : "17.7rem",
  alignItems: "center",
  maxHeight: "100%",
  minWidth: "0",
  flexShrink: "1",
  overflowY: "auto",
}));

export const buttonStyle: SxProps = {
  marginTop: "1rem",
  marginBottom: "1rem",
  width: "fit-content",
  whiteSpace: "nowrap",
};

interface SlidePreviewItemProps {
  isActive: boolean;
}

export const SlidePreviewItem = styled(Paper, {
  shouldForwardProp: prop => prop !== "isActive",
})<SlidePreviewItemProps>(({ theme, isActive }) => ({
  marginTop: "1rem",
  width: "13.6rem",
  height: "7.65rem",
  cursor: "pointer",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    border: isActive ? `3px solid ${theme.palette.secondary.main}` : "none",
    borderRadius: "4px",
    pointerEvents: "none",
  },
}));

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
