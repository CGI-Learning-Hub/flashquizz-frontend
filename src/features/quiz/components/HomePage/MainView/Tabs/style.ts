import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

import { ITabWrapperProps } from "./types";

export const TabsWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "15rem",
  padding: "1rem",
  gap: ".5rem",
  borderRight: `1px solid ${theme.palette.divider}`,
  [theme.breakpoints.down("laptop")]: {
    display: "none",
  },
}));

export const TabWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "isSelected",
})<ITabWrapperProps>(({ isSelected, theme }) => ({
  width: "100%",
  backgroundColor: isSelected ? theme.palette.primary.lighter : "none",
  display: "flex",
  borderRadius: ".5rem",
  padding: ".5rem .5rem .5rem 1rem",
  cursor: "pointer",
  "& .tab-name": {
    fontWeight: isSelected ? "600" : "normal",
  },
  "&:hover": {
    backgroundColor: theme.palette.primary.light,
    ".tab-name": {
      fontWeight: "600",
    },
  },
}));

export const TabNameStyle: SxProps = {
  marginLeft: ".5rem",
};
