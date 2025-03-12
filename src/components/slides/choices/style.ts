import { SxProps, styled } from "@cgi-learning-hub/ui";
import { FormGroup } from "@mui/material";

export const choicesTitleWrapperSx: SxProps = {
  display: "flex",
  justifyContent: "space-between",
};

export const correctAnswerTextSx: SxProps = {
  marginRight: "2rem",
};

export const FormGroupChoices = styled(FormGroup, {
  shouldForwardProp: prop => prop !== "marginChoice",
})<{ marginChoice?: boolean }>(({ marginChoice }) => ({
  marginBottom: marginChoice ? "1rem" : "none",
}));

export const radioGroupSx: SxProps = {
  width: "100%",
  display: "flex",
  gap: "1rem",
};

export const choiceWrapperSx: SxProps = {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
};
