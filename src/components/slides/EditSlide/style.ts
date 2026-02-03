import { Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const SlideWrapper = styled(Paper, {
  shouldForwardProp: prop => prop !== "isSlidePresentation",
})<{ isSlidePresentation?: boolean }>(({ theme, isSlidePresentation }) => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  padding: "1rem 2rem 2rem 2rem",
  margin: "0 1rem 2rem 0",
  backgroundColor: theme.palette.background.paper,
  overflowY: "auto",
  ...(isSlidePresentation && {
    maxHeight: "530px",
    [theme.breakpoints.down("laptop")]: {
      maxHeight: "400px",
    },
  }),
  ...(!isSlidePresentation && {
    height: "fit-content",
    maxHeight: "calc(100% - 2rem)",
  }),
  [theme.breakpoints.down("laptop")]: {
    marginInline: "1rem",
  },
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
