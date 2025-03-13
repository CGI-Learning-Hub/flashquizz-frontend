import { Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { Breakpoints } from "@/core/enum/breakpoints";

export const SlideWrapper = styled(Paper, {
  shouldForwardProp: prop => prop !== "slidePresentation",
})<{ slidePresentation?: boolean }>(({ theme, slidePresentation }) => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  maxHeight: Breakpoints.MD,
  padding: "1rem 2rem 2rem 2rem",
  margin: "0 1rem 2rem 0",
  backgroundColor: theme.palette.background.paper,
  overflowY: "auto",
  ...(slidePresentation && {
    overflowY: "visible",
    maxHeight: "530px",
    "@media (max-width: 1200px)": {
      maxHeight: "400px",
    },
  }),
}));

export const slideContentStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
};

export const footerSlideStyle: SxProps = {
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  padding: "1rem 0 .5rem 0",
  marginTop: "auto",
  zIndex: 1,
};
