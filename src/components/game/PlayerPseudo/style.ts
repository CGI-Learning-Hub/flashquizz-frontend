import { Box, ColorPickerSlotProps, SxProps, styled } from "@cgi-learning-hub/ui";

import { IPlayerPseudoContainerProps } from "./types";

export const PlayerPseudoContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "isMobile",
})<IPlayerPseudoContainerProps>(({ isMobile }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: isMobile ? "100%" : "70%",
  alignItems: isMobile ? "center" : "flex-start",
  padding: isMobile ? "3% 4%" : "3% 6%",
  justifyContent: "space-between",
  boxSizing: "border-box",
  overflow: "hidden",
}));

export const headerStyle: SxProps = {
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  zIndex: 1,
  alignItems: "center",
  gap: 1,
};

export const bottomStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  gap: "5rem",
  alignItems: "inherit",
  width: "100%",
  maxWidth: "100%",
};

export const metaTitlePseudoStyle: SxProps = {
  fontSize: "clamp(1.5rem, 2.5vw, 3.5rem)",
  wordBreak: "break-word",
  overflowWrap: "break-word",
};

export const titleQuizStyle: SxProps = {
  fontSize: "clamp(1.8rem, 3vw, 3rem)",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  maxWidth: "100%",
};

export const buttonLogoutStyle: SxProps = {
  height: "fit-content",
  padding: "0.2rem 1rem",
  flexShrink: 0,
};

export const buttonStyle: SxProps = {
  fontSize: "clamp(0.8rem, 1vw, .8rem)",
  width: "11rem",
};

export const colorPickerStyle: ColorPickerSlotProps = {
  circlePickerBox: {
    width: "177px",
  },
};
