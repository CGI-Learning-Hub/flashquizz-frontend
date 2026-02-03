import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

import { HeaderWrapperProps } from "./types";

export const HeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "headerColor",
})<HeaderWrapperProps>(({ headerColor }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: ".8rem 1rem",
  gap: "1rem",
  backgroundColor: headerColor,
  width: "100%",
  height: "4rem",
}));

export const HeaderImgContainer: SxProps = {
  maxWidth: 1800,
  width: "100%",
  height: "100%",
  padding: "0 1rem",
};

export const logoutButtonStyle: SxProps = {
  color: "common.white",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    transform: "scale(1.1)",
  },
};
