import { Card, SxProps, styled } from "@cgi-learning-hub/ui";

import { StyledCardProps } from "./types";

export const StyledCard = styled(Card, {
  shouldForwardProp: prop => !["borderColor", "isSelected", "isValidated"].includes(prop as string),
})<StyledCardProps>(({ theme, borderColor, isSelected, isValidated }) => ({
  display: "flex",
  alignItems: "center",
  minHeight: "4rem",
  [theme.breakpoints.up("tablet")]: {
    minHeight: "5rem",
  },
  overflow: "hidden",
  borderWidth: isSelected ? "3px 3px 3px 0" : 0,
  borderColor,
  borderRadius: 8,
  opacity: isValidated && !isSelected ? 0.5 : 1,
  transition: "opacity 0.3s, box-shadow 0.2s",
  cursor: isValidated ? "none" : "pointer",
  "&:hover": {
    boxShadow: !isValidated && !isSelected ? theme.shadows[8] : undefined,
  },
}));

export const titleStyle: SxProps = {
  display: "flex",
  flex: 1,
  padding: { mobile: 1, tablet: 1.5, laptop: 2 },
};
