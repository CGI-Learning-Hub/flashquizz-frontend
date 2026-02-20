import { styled } from "@cgi-learning-hub/ui";

import { columnBoxStyle } from "@/shared/styles/boxStyles";

export const mainViewWrapperStyle = {
  ...columnBoxStyle,
  maxWidth: 1400,
  backgroundColor: "#FFFFFF",
  minHeight: "calc(100vh - 3.5rem)",
};

export const HomeContainer = styled("div")(({ theme }) => ({
  display: "flex",
  minHeight: "100%",
  flex: "1",
  borderTop: `1px solid ${theme.palette.divider}`,
}));

export const QuizzContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "calc(100% - 15rem)",
  [theme.breakpoints.down("laptop")]: {
    width: "100%",
  },
}));

export const SearchContainer = styled("div")(({ theme }) => ({
  width: "100%",
  padding: "1rem",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));
