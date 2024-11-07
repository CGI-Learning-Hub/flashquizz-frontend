import { styled, SxProps } from "@mui/material";

export const MainWrapper = styled("div")(() => ({
  boxSizing: "border-box",
  display: "flex",
  padding: " 0 8rem",
  flexDirection: "column",
  width: "100%",
  height: "100%"
}));

export const HomepageStyle: SxProps = {
  minHeight: "100vh"
}
