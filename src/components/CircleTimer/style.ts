import { Box, styled } from "@cgi-learning-hub/ui";

export const Time = styled(Box)<{ up?: boolean; down?: boolean }>(({ up, down }) => ({
  position: "absolute",
  left: 0,
  top: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  transform: up ? "translateY(-100%)" : down ? "translateY(100%)" : "translateY(0)",
  transition: "all 0.2s",
  opacity: up || down ? 0 : 1,
}));
