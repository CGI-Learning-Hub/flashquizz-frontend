import { SxProps } from "@cgi-learning-hub/ui";

export const boxContainerPlayerPseudoStyle = (isMobile: boolean): SxProps => {
  return {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    width: isMobile ? "100%" : "70%",
    gap: "12rem",
    paddingLeft: "10%",
    paddingTop: "1%",
    paddingRight: isMobile ? "5%" : "none",
  };
};

export const boxMetaTitleStyle: SxProps = {
  display: "flex",
  alignItems: "center",
  gap: ".5rem",
};

export const metaTitlePseudoStyle: SxProps = {
  width: "100%",
  fontSize: "clamp(1.5rem, 2.5vw, 3.5rem);",
};
export const titleQuizStyle: SxProps = {
  fontSize: "clamp(2rem, 3vw, 3rem)",
};

export const buttonLogoutStyle: SxProps = {
  fontSize: "clamp(.6rem, 1vw, 1.5rem);",
};

export const logoutIconStyle: SxProps = {
  fontSize: "clamp(.8rem, 1vw, 2rem) !important;",
};

export const buttonStyle: SxProps = {
  fontSize: "clamp(0.8rem, 1vw, .8rem)",
  width: "11rem",
};
