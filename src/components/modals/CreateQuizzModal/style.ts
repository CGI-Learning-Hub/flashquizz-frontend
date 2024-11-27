import { Box, Paper, SxProps, styled } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";

export const ModalWrapper = styled(Paper)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60vw",
  backgroundColor: "#FFFFFF",
  borderRadius: "8px",
  maxWidth: Breakpoints.MD,
  [theme.breakpoints.down("md")]: {
    width: "80vw",
  },
  [theme.breakpoints.down("sm")]: {
    width: "90vw",
  },
}));

export const ModalHeaderStyle: SxProps = {
  padding: "2rem 0 0 2.5rem",
};

export const IconButtonStyle: SxProps = {
  position: "absolute",
  top: "1.5rem",
  right: "1.75rem",
};

export const ContentStyle: SxProps = {
  padding: "0 2.5rem",
};

export const TextfieldStyle: SxProps = {
  "& .MuiInputBase-root": {
    borderRadius: "0.8rem",
    "& input": {
      padding: "0.8rem 1.2rem",
      fontSize: "1rem",
    },
  },
  marginBottom: "0.5rem",
};

export const ContentInput = styled(Box)(({ theme }) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  [theme.breakpoints.up("sm")]: {
    marginLeft: "1.75rem",
  },
}));

export const InputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
  },
}));
