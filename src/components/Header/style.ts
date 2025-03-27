import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

import { Breakpoints } from "@/core/enum/breakpoints";

/* eslint-disable @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-explicit-any */
const getThemeColor = (theme: any, path: string) => {
  return path.split(".").reduce((acc, part) => acc[part], theme.palette);
};
/* eslint-enable @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-explicit-any */

export const HeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "headerColor",
})<{ headerColor?: string | null }>(({ theme, headerColor }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: ".8rem 1rem",
  gap: "1rem",
  backgroundColor: headerColor ? getThemeColor(theme, headerColor) : theme.palette.primary.darker,
  width: "100%",
  height: "4rem",
}));

export const HeaderImgContainer: SxProps = {
  maxWidth: Breakpoints.LARGE,
  width: "100%",
  height: "100%",
  padding: "0 1rem",
};

export const ImgWrapper = styled(Box)(() => ({
  height: "100%",
}));

export const Img = styled("img")(() => ({
  height: "100%",
}));
