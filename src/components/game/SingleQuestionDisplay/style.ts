import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const filePreviewWrapperStyle: SxProps<Theme> = theme => ({
  width: "100%",
  mx: "auto",
  mt: 2,
  display: "flex",
  justifyContent: "center",
  overflow: "hidden",
  maxWidth: 800,
  maxHeight: 400,
  [theme.breakpoints.down("laptop")]: {
    maxWidth: 550,
    maxHeight: 300,
  },
  [theme.breakpoints.down("tablet")]: {
    maxWidth: "100%",
    maxHeight: 200,
  },
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
});
