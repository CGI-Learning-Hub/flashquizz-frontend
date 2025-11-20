import { styled } from "@mui/material";

export const LoaderWrapper = styled("div")(() => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

export const ClientLayoutWrapper = styled("div")(() => ({
  height: "100dvh",
  paddingTop: "env(safe-area-inset-top)",
  paddingBottom: "env(safe-area-inset-bottom)",
}));
