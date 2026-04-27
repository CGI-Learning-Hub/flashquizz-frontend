import { Button, SxProps, Theme, styled } from "@cgi-learning-hub/ui";

export const StyledButton = styled(Button)({
  minWidth: "4.7cqw",
  minHeight: "2.7cqw",
  padding: "0.7cqw 1.4cqw",
  fontSize: "1.3cqw",
  "& .MuiButton-startIcon svg": {
    fontSize: "1.7cqw",
  },
});

export const fileSlideWrapperStyle: SxProps<Theme> = {
  width: "auto",
  maxWidth: "40%",
  height: "100%",
  flexShrink: 0,
  display: "flex",
  overflow: "hidden",
  paddingLeft: "2cqw",
  "& > *": {
    width: "auto !important",
    height: "100% !important",
  },
  "& img": {
    maxWidth: "100% !important",
    maxHeight: "100% !important",
    width: "auto !important",
    height: "100% !important",
    objectFit: "contain !important",
  },
};
