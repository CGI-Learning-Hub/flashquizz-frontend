import { SxProps, Theme } from "@cgi-learning-hub/ui";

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
  zIndex: 1,
};

export const paperStyle: SxProps<Theme> = theme => ({
  display: "flex",
  flexDirection: "column",
  padding: "1rem 2rem 2rem 2rem",
  backgroundColor: "background.paper",
  minWidth: 0,
  width: "100%",
  height: "auto",
  justifyContent: "space-between",
  gap: "1rem",
  [theme.breakpoints.down("laptop")]: {
    aspectRatio: "auto",
    height: "100%",
  },
});

export const textFieldStyleWrapperStyle: SxProps = {
  height: "100%",
  position: "relative",
};
