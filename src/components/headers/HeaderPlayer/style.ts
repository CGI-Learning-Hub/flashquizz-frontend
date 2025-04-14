import { SxProps } from "@cgi-learning-hub/ui";

import { spaceBetweenBoxStyle } from "@/core/style/boxStyles";

export const firstBoxTitleAndLogOut: SxProps = {
  ...spaceBetweenBoxStyle,
  gap: "clamp(0.5rem, 1vw, 1rem)",
};
export const metaTitleStyle: SxProps = {
  fontSize: "clamp(1.5rem, 2vw, 3rem);",
};

export const logoStyle: SxProps = {
  height: "clamp(2.4rem, 2vw, 4rem);",
};

export const buttonStyle: SxProps = {
  fontSize: "clamp(.6rem, 2vw, 1rem);",
};

export const logOutIconStyle: SxProps = {
  fontSize: "clamp(.8rem, 2vw, 1rem) !important;",
};

export const pseudoNameStyle: SxProps = {
  fontSize: "clamp(.8rem, 1vw, 1.5rem);",
};
