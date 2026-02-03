import { Box, Theme } from "@cgi-learning-hub/ui";
import { SxProps, styled } from "@mui/material";
import Link from "next/link";

import { centerBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";

import { IHomeHeaderWrapperProps } from "./types";

export const HomeHeaderWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "padding",
})<IHomeHeaderWrapperProps>(({ padding }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  width: "100%",
  padding: padding,
}));

export const ImgStyle: SxProps = {
  height: "3rem",
  width: "3rem",
  cursor: "pointer",
};

export const boxButtonStyle: SxProps = {
  ...centerBoxStyle,
  width: "auto",
  marginLeft: "1rem",
};

export const NavLink = styled(Link)(() => ({
  fontSize: "1.5rem",
  color: FlashquizzColor.DEFAULT,
}));

export const buttonStyle: SxProps = {
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const MenuButtonStyle: SxProps<Theme> = theme => ({
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.up("laptop")]: {
    display: "none",
  },
});

export const Title = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("tablet")]: {
    display: "none",
  },
}));
