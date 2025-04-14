import { SxProps } from "@cgi-learning-hub/ui";

import { centerBoxStyle } from "@/core/style/boxStyles";

export const containerStyle: SxProps = {
  ...centerBoxStyle,
  flexGrow: 1,
};

export const countStyle: SxProps = {
  fontSize: "clamp(10rem, 10vw, 100rem)",
  color: "common.white",
};
