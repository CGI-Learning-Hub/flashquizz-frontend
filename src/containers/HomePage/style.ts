import { SxProps, styled } from "@mui/material";

export const MainWrapper = styled("div")(() => ({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  minHeight: "calc(100vh - 4rem)",
}));

export const HomepageStyle: SxProps = {
  height: "100vh",
};
