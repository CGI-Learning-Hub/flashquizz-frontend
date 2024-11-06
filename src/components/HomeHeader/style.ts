import { styled } from "@mui/material";

export const HomeHeaderWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-around",
  width: "100%",
}));

export const Img = styled("img")(() => ({
  height: "3rem",
  width: "3rem",
}))