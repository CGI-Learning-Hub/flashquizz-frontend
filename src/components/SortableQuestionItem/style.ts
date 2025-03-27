import { Paper, styled } from "@cgi-learning-hub/ui";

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
