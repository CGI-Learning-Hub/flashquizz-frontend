import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const formControlSx: SxProps = {
  width: "16rem",
};

export const paperStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  padding: "2rem",
  marginBottom: "2rem",
  backgroundColor: "background.paper",
  overflowY: "auto",
  gap: "2rem",
  height: "fit-content",
  maxHeight: "calc(100vh - 10rem)",
};

export const imageAndResponsesContainerStyle: SxProps<Theme> = theme => ({
  display: "flex",
  gap: "2rem  ",
  flexDirection: "row",
  [theme.breakpoints.down("laptop")]: {
    flexDirection: "column",
  },
});
