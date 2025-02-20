import { Paper, styled } from "@cgi-learning-hub/ui";

export const PaperStyled = styled(Paper, {
  shouldForwardProp: prop => prop !== "themeGlobal",
})<{ themeGlobal?: string }>(({ themeGlobal }) => ({
  display: "flex",
  width: "100%",
  paddingLeft: "2rem",
  mb: "5rem",
  backgroundImage: `url(/images/${themeGlobal}/slide_background.svg)`,
  backgroundSize: "contain",
  backgroundRepeat: "no-repeat",
  backgroundPositionX: "right",
}));

export const imageLogoFirstSlide = {
  width: "6rem",
  height: "6rem",
};

export const titleStyle = {
  display: "flex",
  paddingTop: "2rem",
};

export const cardStyle = {
  padding: "2rem",
  display: "flex",
  flexDirection: "column",
  margin: "4rem 10rem",
  width: "30%",
  height: "25%",
  boxShadow: "2px 2px 10px rgba(0, 0, 0, 0.12)",
};
