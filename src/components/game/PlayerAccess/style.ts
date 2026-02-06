import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const userInfoStyle: SxProps<Theme> = {
  position: "absolute",
  top: "1rem",
  left: "1rem",
  zIndex: 9999,
};

export const logoutButtonStyle: SxProps = {
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    transform: "scale(1.1)",
  },
};
