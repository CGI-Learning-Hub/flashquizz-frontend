import { SxProps } from "@mui/material";

import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  minHeight: "calc(100vh - 3.5rem)",
};

export const quizzViewContainerStyle: SxProps = {
  display: "flex",
  flex: "1",
};
