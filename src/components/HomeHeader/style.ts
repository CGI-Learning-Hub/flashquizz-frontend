import { SxProps, styled } from "@mui/material";

import { centerBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";

export const HomeHeaderWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-around",
  width: "100%",
  padding: "1.5rem 1.5rem",
  borderBottom: "1px solid #E0DAEF",
}));

export const Img = styled("img")(() => ({
  height: "3rem",
  width: "3rem",
  marginRight: "1rem",
}));

export const BreadscrumbsStyle = {
  "@media (max-width: 480px)": {
    display: "none",
  },
};

export const boxButtonStyle = {
  ...centerBoxStyle,
  width: "auto",
};

export const buttonStyle = {
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const LinkStyle: SxProps = {
  fontSize: "1.3rem",
  fontWeight: "500",
  fontFamily: "Comfortaa, sans-serif",
  color: FlashquizzColor.BLUE,
  "@media (max-width: 768px)": {
    fontSize: "1rem",
  },
};

export const MenuButtonStyle: SxProps = {
  "@media (min-width: 768px)": {
    display: "none",
  },
};
