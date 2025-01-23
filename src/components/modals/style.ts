import { SxProps, Theme } from "@mui/material";

export const ContentStyle: SxProps = {
  padding: "0 2.5rem",
};

export const ModalHeaderStyle: SxProps = {
  padding: "2rem 0 0 2.5rem",
};

export const TitleStyle: SxProps = {
  color: theme => (theme as unknown as Theme)?.palette?.grey?.darker ?? "#383D3E",
  fontSize: "1.75rem",
  fontWeight: "600",
  marginBottom: "0.5rem",
};

export const ButtonContainerStyle: SxProps = {
  py: 3,
  display: "flex",
  justifyContent: "flex-end",
  gap: 1,
};
