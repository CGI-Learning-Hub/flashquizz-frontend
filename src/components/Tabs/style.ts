import { Box, SxProps, styled } from "@cgi-learning-hub/ui";

import { TabWrapperProps } from "./types";

export const TabsWrapperStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  width: "20rem",
  padding: "1rem",
  gap: ".5rem",
  borderRight: "1px solid #E0DAEF",
  "@media (max-width: 900px)": {
    width: "15rem",
  },
  "@media (max-width: 768px)": {
    display: "none",
  },
};

export const TabWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "isSelected",
})<TabWrapperProps>(({ isSelected, theme }) => ({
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
