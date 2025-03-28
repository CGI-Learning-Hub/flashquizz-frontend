import { SxProps } from "@mui/material";

export const formControlSx: SxProps = {
  width: "16rem",
};

export const paperStyle: SxProps = {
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

export const imageAndResponsesContainerStyle: SxProps = {
  display: "flex",
  gap: "2rem  ",
  flexDirection: "row",
  "@media (max-width: 950px)": {
    flexDirection: "column",
  },
};
