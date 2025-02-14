import { SxProps } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";

export const quizzViewWrapperStyle: SxProps = {
  ...columnBoxStyle,
  maxWidth: `${Breakpoints.XXL}px`,
  minHeight: "calc(100vh - 3.5rem)",
};

export const quizzViewContainerStyle: SxProps = {
  display: "flex",
  flex: "1",
};
