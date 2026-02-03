import { Box, SxProps, Theme, styled } from "@mui/material";

import { FlashquizzColor } from "@/core/style/colors";

import { IContainerProps, IFormWrapperProps } from "./types";

export const Container = styled(Box, {
  shouldForwardProp: prop => prop !== "isMobile",
})<IContainerProps>(({ isMobile }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: isMobile ? "100%" : "60%",
  justifyContent: "center",
  alignItems: "center",
  gap: "3rem",
}));

export const logoWrapperStyle: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

export const titleStyle: SxProps<Theme> = {
  fontFamily: "Comfortaa",
  fontSize: { mobile: 25, tablet: 50, laptop: 75 },
  color: FlashquizzColor.DEFAULT,
};

export const FormWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "isMobile",
})<IFormWrapperProps>(({ isMobile }) => ({
  display: "flex",
  justifyContent: "center",
  gap: "2rem",
  flexDirection: isMobile ? "column" : "row",
  ...(isMobile && { alignItems: "center" }),
}));

export const textFieldStyle: SxProps<Theme> = {
  width: "fit-content",
};

export const buttonStyle: SxProps<Theme> = {
  minWidth: "120px",
};

export const userInfoStyle: SxProps<Theme> = {
  position: "absolute",
  top: "1rem",
  left: "1rem",
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  zIndex: 9999,
};

export const userNameStyle: SxProps<Theme> = {
  fontSize: "1rem",
  color: "text.secondary",
};

export const logoutButtonStyle: SxProps = {
  color: "primary.main",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    transform: "scale(1.1)",
  },
};
