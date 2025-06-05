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
  fontSize: { xs: 25, sm: 50, md: 75 },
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
