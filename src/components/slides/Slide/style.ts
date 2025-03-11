import { Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { Breakpoints } from "@/core/enum/breakpoints";

export const SlideWrapper = styled(Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  maxHeight: Breakpoints.LG,
  overflow: "auto",
  padding: "1rem 2rem 2rem 2rem",
  margin: "0 1rem 2rem 0",
  backgroundColor: theme.palette.background.paper,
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
  padding: "1rem 0 .5rem 0",
  marginTop: "auto",
  zIndex: 1,
};
