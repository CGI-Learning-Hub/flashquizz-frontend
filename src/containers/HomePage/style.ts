import { SxProps, styled } from "@mui/material";

export const MainWrapper = styled("div")(() => ({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  height: "100%",
}));

export const HomepageStyle: SxProps = {
  minHeight: "100vh",
};
