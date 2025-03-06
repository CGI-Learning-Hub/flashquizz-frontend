import { Box, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

export const allSlidesContainerStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  width: "17.7rem",
  alignItems: "center",
  maxHeight: "100%",
  minWidth: "0",
  flexShrink: "1",
  overflowY: "auto",
  "&::-webkit-scrollbar": {
    width: "0.4rem",
    height: "0.8rem",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "divider",
    borderRadius: "0.3rem",
  },
};

export const buttonStyle: SxProps = {
  marginTop: "1rem",
  marginBottom: "1rem",
  width: "fit-content",
  whiteSpace: "nowrap",
};

interface QuestionItemProps {
  isActive: boolean;
}

export const QuestionItem = styled(Paper, {
  shouldForwardProp: prop => prop !== "isActive",
})<QuestionItemProps>(({ theme, isActive }) => ({
  marginTop: "1rem",
  width: "13.7rem",
  height: "7.7rem",
  border: `3px solid ${isActive ? theme.palette.secondary.main : "transparent"}`,
  cursor: "pointer",
  position: "relative",
}));

export const listStyle: SxProps = {
  listStyleType: "none",
  margin: "0",
  padding: "0",
};

export const SlideIconWrapper = styled(Box)(({ theme }) => ({
  color: theme.palette.secondary.main,
  position: "absolute",
  top: "0.5rem",
  left: "0.5rem",
  ".MuiSvgIcon-root": {
    fontSize: "1.5rem",
  },
}));
