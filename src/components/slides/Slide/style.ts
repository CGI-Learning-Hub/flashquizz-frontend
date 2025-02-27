import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

import { Breakpoints } from "@/core/enum/breakpoints";

export const SlideWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  maxHeight: Breakpoints.LG,
  padding: "2rem 2rem 0.5rem 2rem",
  margin: "0 1rem 2rem 0",
  borderRadius: "0.5rem",
  backgroundColor: theme.palette.background.paper,
  boxShadow: "0 0 1rem rgba(0, 0, 0, 0.1)",
}));

export const slideContentStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
};

export const footerSlideStyle: SxProps = {
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  padding: "0.5rem",
  marginTop: "auto",
  zIndex: 1,
};
