import { SxProps, Theme } from "@cgi-learning-hub/ui";

import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  maxWidth: 1800,
  height: "calc(100vh - 4rem)",
};

export const quizzViewContainerStyle: SxProps<Theme> = theme => ({
  display: "flex",
  flex: "1",
  gap: "1rem",
  padding: "1.5rem",
  overflowY: "hidden",
  [theme.breakpoints.down("laptop")]: {
    overflowY: "auto",
  },
});

export const containerWrapperStyle: SxProps<Theme> = theme => ({
  flex: 1,
  display: "flex",
  flexDirection: "row",
  gap: "1rem",
  [theme.breakpoints.down("laptop")]: {
    flexDirection: "column",
  },
});
