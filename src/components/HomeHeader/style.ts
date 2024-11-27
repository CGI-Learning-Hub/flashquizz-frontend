import { Link, SxProps, styled } from "@mui/material";

import { centerBoxStyle } from "@/core/style/boxStyles";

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
  marginRight: "1rem",
};

export const BreadscrumbsStyle: SxProps = {
  "@media (max-width: 480px)": {
    display: "none",
  },
};

export const boxButtonStyle: SxProps = {
  ...centerBoxStyle,
  width: "auto",
};

export const buttonStyle: SxProps = {
  width: "fit-content",
  whiteSpace: "nowrap",
};

export const BreadcrumbsLink = styled(Link)(({ theme }) => ({
  fontSize: "1.3rem",
  fontWeight: "500",
  fontFamily: "Comfortaa",
  color: theme.palette.primary.dark,
  "@media (max-width: 768px)": {
    fontSize: "1rem",
  },
}));

export const MenuButtonStyle: SxProps = {
  "@media (min-width: 768px)": {
    display: "none",
  },
};
