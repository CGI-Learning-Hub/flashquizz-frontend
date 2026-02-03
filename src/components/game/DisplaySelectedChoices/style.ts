import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const answerStyle: SxProps<Theme> = theme => ({
  marginBottom: "1rem",
  [theme.breakpoints.up("laptop")]: {
    fontSize: "1.5rem",
  },
});

export const iconStyle: SxProps = {
  marginTop: "3rem",
  marginBottom: "0.8rem",
  fontSize: "2rem",
};
