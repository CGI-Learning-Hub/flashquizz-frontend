import { SxProps } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  maxWidth: Breakpoints.LARGE,
  height: "calc(100vh - 4rem)",
};

export const quizzViewContainerStyle: SxProps = {
  display: "flex",
  flex: "1",
  gap: "1rem",
  padding: "1.5rem",
  overflowY: "hidden",
  "@media (max-width: 950px)": {
    overflowY: "auto",
  },
};

export const containerWrapperStyle: SxProps = {
  flex: 1,
  display: "flex",
  flexDirection: "row",
  gap: "1rem",
  "@media (max-width: 950px)": {
    flexDirection: "column",
  },
};
