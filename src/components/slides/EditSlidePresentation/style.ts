import { SxProps } from "@cgi-learning-hub/ui";

export const addZoneStyle: SxProps = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
};

export const previewContainerStyle: SxProps = {
  flexGrow: 1,
  minHeight: 0,
  overflow: "hidden",
};

export const mediaStyle: SxProps = {
  display: "flex",
  width: "100%",
  height: "75%",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
};

export const iconButtonStyle: SxProps = {
  position: "absolute",
  right: "-36px",
  top: "-10px",
};

export const paperStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  padding: "1rem 2rem 2rem 2rem",
  marginBottom: "2rem",
  backgroundColor: "background.paper",
  aspectRatio: "16 / 9",
  minWidth: 0,
  width: "auto",
  height: "auto",
  justifyContent: "space-between",
  gap: "1rem",
};

export const textFieldStyleWrapperStyle: SxProps = {
  maxHeight: "80%",
  position: "relative",
};
