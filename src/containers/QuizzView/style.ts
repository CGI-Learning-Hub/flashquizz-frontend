import { SxProps } from "@mui/material";

import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  height: "calc(100vh - 4rem)",
};

export const quizzViewContainerStyle: SxProps = {
  display: "flex",
  flex: "1",
  overflowY: "hidden",
};
