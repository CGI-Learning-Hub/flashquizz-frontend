import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const paperStyle: SxProps<Theme> = theme => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "5rem",
  width: "5rem",
  height: "fit-content",
  [theme.breakpoints.down("laptop")]: {
    flexDirection: "column",
    width: "100%",
  },
});

export const buttonListStyle: SxProps<Theme> = theme => ({
  listStyle: "none",
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-evenly",
  alignItems: "center",
  height: "100%",
  width: "100%",
  [theme.breakpoints.up("laptop")]: {
    padding: "1.8rem 0",
    gap: "1rem",
    flexDirection: "column",
  },
});
