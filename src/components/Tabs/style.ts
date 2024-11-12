import { Box, SxProps, styled } from "@mui/material";

import { TabWrapperProps } from "./types";

export const TabsWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "30rem",
  padding: "1rem",
  gap: ".5rem",
  borderRight: "1px solid #E0DAEF",
  height: "100%",
  "@media (max-width: 768px)": {
    display: "none",
  },
}));

export const TabWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== "isSelected",
})<TabWrapperProps>(({ isSelected }) => ({
  width: "100%",
  backgroundColor: isSelected ? "#E8DEF8" : "none",
  display: "flex",
  borderRadius: ".5rem",
  padding: ".5rem .5rem .5rem 1rem",
  cursor: "pointer",
  "& .tab-name": {
    fontWeight: isSelected ? "600" : "normal",
  },
  "&:hover": {
    backgroundColor: "#E8DEF8",
    ".tab-name": {
      fontWeight: "600",
    },
  },
}));

export const TabNameStyle: SxProps = {
  marginLeft: ".5rem",
};
