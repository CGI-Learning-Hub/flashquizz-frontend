import { SxProps } from "@mui/material";
import { CSSProperties } from "react";

export const containerPreviewStyle: SxProps = {
  display: "flex",
  width: "100%",
  height: "100%",
  position: "relative",
  justifyContent: "center",
  alignItems: "center",
};

export const iconButtonStyle: SxProps = {
  position: "absolute",
  alignSelf: "flex-start",
  right: "-32px",
};

export const videoStyle: CSSProperties = {
  position: "absolute",
  width: "auto",
  height: "auto",
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain",
};
