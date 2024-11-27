import { styled } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";

export const mainViewWrapperStyle = {
  ...columnBoxStyle,
  maxWidth: `${Breakpoints.XXL}px`,
  backgroundColor: "#FFFFFF",
  height: "calc(100vh - 3.5rem)",
};

export const HomeContainer = styled("div")(() => ({
  display: "flex",
  height: "100%",
}));

export const QuizzContainer = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
}));

export const SearchContainer = styled("div")(() => ({
  backgroundColor: "#fafafa",
  padding: "1rem",
  borderBottom: "1px solid #E0DAEF",
}));
