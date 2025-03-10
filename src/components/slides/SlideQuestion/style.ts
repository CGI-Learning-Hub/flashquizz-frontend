import { Box } from "@cgi-learning-hub/ui";
import { SxProps, styled } from "@mui/material";

export const titleWrapperSx: SxProps = {
  display: "flex",
  alignItems: "flex-end",
  gap: "0.5rem",
  marginBottom: "2rem",
};

export const titleIconSx: SxProps = {
  fontSize: "2rem",
};

export const TitleIconWrapper = styled(Box)(({ theme }) => ({
  color: theme.palette.secondary.main,
}));

export const questionParamWrapperSx: SxProps = {
  display: "flex",
  "@media (max-width: 950px)": {
    flexDirection: "column",
  },
  gap: "1rem",
  marginBottom: "1rem",
};

export const questionWrapperSx: SxProps = {
  marginBottom: "1rem",
};

export const imagePickerWrapperSx: SxProps = {
  marginBottom: "1rem",
};

export const formControlSx: SxProps = {
  width: "16rem",
};
