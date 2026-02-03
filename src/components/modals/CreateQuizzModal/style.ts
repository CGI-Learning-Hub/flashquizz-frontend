import { Box, Paper } from "@cgi-learning-hub/ui";
import { SxProps, styled } from "@mui/material";

export const ModalWrapper = styled(Paper)(() => ({
  backgroundColor: "#FFFFFF",
  maxWidth: 992,
}));

export const IconButtonStyle: SxProps = {
  position: "absolute",
  top: "1.5rem",
  right: "1.75rem",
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
  [theme.breakpoints.up("tablet")]: {
    marginLeft: "1.75rem",
  },
}));

export const InputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  [theme.breakpoints.down("tablet")]: {
    flexDirection: "column",
  },
}));
