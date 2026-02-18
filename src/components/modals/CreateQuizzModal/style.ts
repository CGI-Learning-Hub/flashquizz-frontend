import { Box, styled } from "@cgi-learning-hub/ui";

export const ContentInput = styled(Box)(({ theme }) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  [theme.breakpoints.up("tablet")]: {
    marginLeft: "1.75rem",
  },
}));

export const InputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  [theme.breakpoints.down("tablet")]: {
    flexDirection: "column",
  },
}));
