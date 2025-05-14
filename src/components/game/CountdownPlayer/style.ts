import { SxProps } from "@cgi-learning-hub/ui";

import { centerBoxStyle } from "@/core/style/boxStyles";

export const containerCountDownPageStyle: SxProps = {
  backgroundColor: "primary.main",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  padding: "2.5%",
};

export const flashQuizzLogoStyle: SxProps = {
  height: "clamp(2.5rem,3vw,10rem)",
  width: "auto",
  maxWidth: "100px",
  flexShrink: 0,
};

export const titleQuizStyle: SxProps = {
  fontSize: "clamp(1.5rem,2vw,4rem)",
};

export const containerStyle: SxProps = {
  ...centerBoxStyle,
  flexGrow: 1,
};

export const countStyle: SxProps = {
  fontSize: "clamp(10rem, 10vw, 100rem)",
  color: "common.white",
  transition: "all 300ms ease-in-out",
};
