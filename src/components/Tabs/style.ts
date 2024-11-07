import { Box, styled, SxProps } from "@mui/material";
import { TabWrapperProps } from "./types";

export const TabsWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "30rem",
  padding: "1rem",
  gap: "0.5rem",
  borderRight: "1px solid #E0DAEF",
  height: "100%"
}));

export const TabWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isSelected',
})<TabWrapperProps>(
  ({ isSelected }) => ({
  width: "100%",
  backgroundColor: isSelected ? "#E8DEF8" : "none",
  borderRadius: "0.5rem",
  padding: "0.5rem 0.5rem 0.5rem 1rem",
  cursor: "pointer",
  '& span': {
    fontWeight: isSelected ? "600" : "normal"
  },
  '&:hover': {
    backgroundColor: "#E8DEF8",
    'span': {
      fontWeight: "600"
    }
  }
}))

export const TabNameStyle: SxProps = {
  marginLeft: "0.5rem",
}