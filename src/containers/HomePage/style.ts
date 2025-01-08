import { SxProps, styled } from "@mui/material";

export const MainWrapper = styled("div")(() => ({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  minHeight: "calc(100vh - 3.5rem)",
}));

export const HomepageStyle: SxProps = {
  minHeight: "100vh",
};
