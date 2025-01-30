import { Box } from "@cgi-learning-hub/ui";
import { SxProps, styled } from "@mui/material";
import Link from "next/link";

import { centerBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";

export const HomeHeaderWrapper: SxProps = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-around",
  width: "100%",
  padding: "1.5rem 1.5rem",
  borderBottom: "1px solid #E0DAEF",
};

export const ImgStyle: SxProps = {
  height: "3rem",
  width: "3rem",
  marginRight: ".5rem",
  cursor: "pointer",
};

export const boxButtonStyle: SxProps = {
  ...centerBoxStyle,
  width: "auto",
};

export const NavLink = styled(Link)(() => ({
  fontSize: "1.5rem",
  color: FlashquizzColor.DEFAULT,
}));

export const buttonStyle: SxProps = {
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const MenuButtonStyle: SxProps = {
  "@media (min-width: 950px)": {
    display: "none",
  },
};

export const Title = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));
