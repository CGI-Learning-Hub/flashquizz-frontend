import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

export const ActionBarWrapper: SxProps = {
  position: "fixed",
  bottom: 0,
  right: 0,
  left: 0,
  zIndex: "100",
};

export const ActionBarListContainer = styled(Box)(({ theme }) => ({
  padding: "1.1rem",
  display: "flex",
  gap: "1rem",
  background: theme.palette.primary.main,
}));
