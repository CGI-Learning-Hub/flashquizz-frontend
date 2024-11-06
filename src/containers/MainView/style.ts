import { Breakpoints } from "@/core/breakpoints";
import { columnBoxStyle } from "@/core/style/boxStyles";
import { styled } from "@mui/material";

export const mainViewWrapperStyle = {
  ...columnBoxStyle,
  maxWidth: `${Breakpoints.XXL}px`,
};

export const HomeContainer = styled("div")(() => ({
  display: "flex"
}))

export const QuizzContainer = styled("div")(() => ({
  display: "flex",
  flexDirection: "column"
}))
