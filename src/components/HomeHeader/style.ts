import { centerBoxStyle, flexStartBoxStyle } from "@/core/style/boxStyles";
import { styled, SxProps } from "@mui/material";

export const HomeHeaderWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-around",
  width: "100%",
  padding: "1.5rem 1.5rem",
  borderBottom: "1px solid #E0DAEF"
}));

export const Img = styled("img")(() => ({
  height: "3rem",
  width: "3rem",
  marginRight: "1rem",
}))

export const BreadscrumbsStyle = {
  ...flexStartBoxStyle
}

export const boxButtonStyle = {
  ...centerBoxStyle,
  width: "auto"
}

export const buttonStyle = {
  width: "fit-content",
  whiteSpace: "nowrap"
}

export const LinkStyle: SxProps = {
  fontSize: "1.3rem"
}