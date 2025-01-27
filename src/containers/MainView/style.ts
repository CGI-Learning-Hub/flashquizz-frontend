import { styled } from "@mui/material";

import { Breakpoints } from "@/core/enum/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";

export const mainViewWrapperStyle = {
  ...columnBoxStyle,
  maxWidth: `${Breakpoints.XXL}px`,
  backgroundColor: "#FFFFFF",
  minHeight: "calc(100vh - 3.5rem)",
};

export const HomeContainer = styled("div")(() => ({
  display: "flex",
  minHeight: "100%",
  flex: "1",
}));

export const QuizzContainer = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "calc(100% - 20rem)",
  "@media (max-width: 900px)": {
    width: "calc(100% - 15rem)",
  },
  "@media (max-width: 768px)": {
    width: "100%",
  },
}));

export const SearchContainer = styled("div")(() => ({
  width: "100%",
  padding: "1rem",
  borderBottom: "1px solid #E0DAEF",
}));
