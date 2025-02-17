import { Button, SxProps, styled } from "@cgi-learning-hub/ui";

export const SelectableButton = styled(Button)<{ selected?: boolean }>(({ theme, selected }) => {
  const baseColor = selected ? theme.palette.secondary.main : "#373c3d";
  return {
    minWidth: "100%",
    color: baseColor,
    "&:hover": {
      "--variant-textBg": "none",
      color: theme.palette.secondary.main,
    },
  };
});

export const buttonBoxSx: SxProps = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export const buttonIconSx: SxProps = {
  fontSize: "2rem",
};

export const listElementSx: SxProps = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
};
