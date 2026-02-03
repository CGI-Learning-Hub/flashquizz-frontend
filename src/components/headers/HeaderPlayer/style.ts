import { SxProps, Theme, TypographyProps } from "@cgi-learning-hub/ui";

export const firstBoxTitleAndLogout: SxProps = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  gap: "clamp(0.5rem, 1vw, 1rem)",
};
export const metaTitleStyle: SxProps = {
  fontSize: "clamp(1.5rem, 2vw, 3rem);",
};

export const logoStyle: SxProps = {
  flexShrink: 0,
};

export const titleQuizHeaderStyle: TypographyProps = {
  fontSize: "clamp(1rem, 2vw, 3rem)",
  color: "text.secondary",
};
export const boxTitleOrCountStyle: SxProps<Theme> = theme => ({
  width: "60%",
  display: "flex",
  justifyContent: "center",
  [theme.breakpoints.down("tablet")]: {
    maxWidth: "30%",
  },
});

export const buttonStyle: SxProps = {
  fontSize: "clamp(.6rem, 2vw, 1rem);",
};

export const logoutIconStyle: SxProps = {
  fontSize: "clamp(.8rem, 2vw, 1rem) !important;",
};

export const pseudoNameStyle: SxProps = {
  fontSize: "clamp(.8rem, 1vw, 1.5rem);",
};
