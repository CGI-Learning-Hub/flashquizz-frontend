import { Box, Button, Checkbox, Paper, SxProps, styled } from "@cgi-learning-hub/ui";

import { IChoicePaperProps } from "./types";

const excludeChoicePaperProps = ["isSelected", "letterColor", "isValidated"];
export const ChoicePaper = styled(Paper, {
  shouldForwardProp: prop => !excludeChoicePaperProps.includes(prop as string),
})<IChoicePaperProps>(({ theme, isSelected, letterColor, isValidated }) => ({
  display: "flex",
  borderRadius: "0.5rem",
  overflow: "hidden",
  cursor: isValidated ? "none" : "pointer",
  height: "5rem",
  border: isSelected ? `2px solid ${letterColor}` : "none",
  opacity: isValidated && !isSelected ? 0.5 : 1,
  boxShadow: theme.shadows[4],
  transition: "opacity 0.3s, box-shadow 0.2s",
  position: "relative",
  "&:hover": {
    boxShadow: isValidated ? theme.shadows[4] : theme.shadows[8],
  },
  "@media (min-width: 1700px)": {
    height: "8rem",
  },
  "@media (min-width: 1950px)": {
    height: "10rem",
  },
}));

export const BoxColor = styled(Box, {
  shouldForwardProp: prop => prop !== "color",
})<{ color: string }>(({ theme, color }) => ({
  backgroundColor: color,
  color: theme.palette.common.white,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "clamp(0.9rem, 1vw, 2rem)",
  fontWeight: "bold",
  flex: "0 0 clamp(1rem, 7%, 4rem)",
}));

export const boxAnswerLabelStyle: SxProps = {
  height: "100%",
  display: "flex",
  alignItems: "center",
  flex: "1 1 auto",
  padding: "1rem",
  boxSizing: "border-box",
};

export const ValidateButtonContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "isMobile",
})<{ isMobile?: boolean }>(({ isMobile }) => ({
  ...(isMobile
    ? {
        position: "fixed",
        bottom: "1rem",
        right: "1rem",
        zIndex: 1000,
      }
    : {
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: "1rem",
      }),
}));

export const ValidateButton = styled(Button, {
  shouldForwardProp: prop => prop !== "isMobile",
})<{ isMobile?: boolean }>(({ isMobile }) => ({
  ...(isMobile && {
    minWidth: "7.5rem",
    boxShadow: "0 0.25rem 0.5rem rgba(0, 0, 0, 0.15)",
  }),
}));

export const StyledCheckbox = styled(Checkbox)({
  marginRight: "1rem",
  padding: "0.5rem",
  "& .MuiSvgIcon-root": {
    fontSize: "2rem",
  },
});
