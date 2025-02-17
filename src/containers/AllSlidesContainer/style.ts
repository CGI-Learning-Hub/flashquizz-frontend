import { SxProps } from "@mui/material";

export const allSlidesContainerStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  width: "17.7rem",
  alignItems: "center",
  maxHeight: "100%",
  minWidth: "0",
  flexShrink: "1",
  overflowY: "auto",
  "&::-webkit-scrollbar": {
    width: "0.4rem",
    height: "0.8rem",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "divider",
    borderRadius: "0.3rem",
  },
};

export const buttonStyle: SxProps = {
  marginTop: "1rem",
  marginBottom: "1rem",
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const questionStyle: SxProps = {
  marginTop: "1rem",
  minWidth: "13.7rem",
  minHeight: "7.7rem",
};

export const listStyle: SxProps = {
  listStyleType: "none",
  margin: "0",
  padding: "0",
};
