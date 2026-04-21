import { SxProps, Theme } from "@mui/material";

export const paperStyle: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  padding: "2rem",
  marginBottom: "2rem",
  backgroundColor: "background.paper",
  overflowY: "auto",
  gap: "2rem",
  height: "fit-content",
  maxHeight: "calc(100vh - 10rem)",
};

export const formControlSx: SxProps<Theme> = {
  minWidth: 200,
};

export const imageAndOptionsContainerStyle: SxProps<Theme> = {
  display: "flex",
  gap: "2rem",
  flexWrap: "wrap",
};

export const optionsContainerStyle: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
  flex: 1,
};

export const colorPaletteContainerStyle: SxProps<Theme> = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  alignItems: "center",
};

export const colorPaletteOptionStyle: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  "&:hover": {
    opacity: 0.8,
  },
};

export const colorSwatchContainerStyle: SxProps<Theme> = {
  display: "flex",
  borderRadius: "4px",
  overflow: "hidden",
  height: "40px",
};

export const colorSwatchStyle: SxProps<Theme> = {
  width: "20px",
  height: "100%",
};
