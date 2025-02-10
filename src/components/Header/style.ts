import { Box, styled } from "@cgi-learning-hub/ui";

/* eslint-disable @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-explicit-any */
const getThemeColor = (theme: any, path: string) => {
  return path.split(".").reduce((acc, part) => acc[part], theme.palette);
};
/* eslint-enable @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-explicit-any */

export const HeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "headerColor",
})<{ headerColor?: string }>(({ theme, headerColor }) => ({
  display: "flex",
  alignItems: "center",
  padding: ".8rem 1rem",
  gap: "1rem",
  backgroundColor: headerColor ? getThemeColor(theme, headerColor) : theme.palette.primary.darker,
  width: "100%",
  height: "4rem",
}));

export const ImgWrapper = styled(Box)(() => ({
  height: "100%",
}));

export const Img = styled("img")(() => ({
  height: "100%",
  width: "100%",
}));
