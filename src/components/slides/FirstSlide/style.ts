import { Card, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const firstSlideStyle: SxProps = {
  display: "flex",
  alignItems: "center",
  flexGrow: 1,
  height: "calc(100% - 1rem)",
  margin: "0 1rem 1rem 1rem",
};

export const PaperStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "themeGlobal",
})<{ themeGlobal?: string }>(({ theme, themeGlobal }) => ({
  display: "flex",
  padding: "2rem",
  width: "100%",
  aspectRatio: "16 / 9",
  maxHeight: "100%",
  position: "relative",
  background: `url(/images/${themeGlobal}/slide_background.svg)`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundColor: theme.palette.background.paper,
}));

export const imageLogoFirstSlide: SxProps = {
  width: "6rem",
  height: "6rem",
};

export const titleStyle = {
  display: "flex",
};

export const CodeWrapper = styled(Card, {
  shouldForwardProp: prop => prop !== "isLower1250",
})<{ isLower1250?: boolean }>(({ isLower1250 }) => ({
  padding: isLower1250 ? "1rem" : "2rem 2rem 1rem 2rem",
  margin: "0 0 5% 5%",
  display: "flex",
  width: isLower1250 ? "200px" : "400px",
  height: "auto",
  flexDirection: "column",
  justifyContent: "flex-end",
}));
