import { Paper, styled } from "@cgi-learning-hub/ui";

export const PaperPresentationStyled = styled(Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "auto",
  padding: "1rem",
  position: "relative",
  backgroundColor: theme.palette.background.paper,
  overflow: "hidden",
  aspectRatio: "16/9",
}));
