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
  width: "55cqw",
  height: "100%",
  flexShrink: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  "& img": {
    maxWidth: "100% !important",
    maxHeight: "100% !important",
    width: "auto !important",
    height: "auto !important",
    objectFit: "cover !important",
    transform: "translateX(-25%)",
  },
};
