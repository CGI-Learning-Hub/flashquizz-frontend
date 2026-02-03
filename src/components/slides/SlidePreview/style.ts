import { Button, SxProps, styled } from "@cgi-learning-hub/ui";

export const StyledButton = styled(Button)({
  minWidth: "4.4cqw",
  minHeight: "2.6cqw",
  padding: "0.4cqw 1.1cqw",
  fontSize: "1cqw",
  "& .MuiButton-startIcon svg": {
    fontSize: "1cqw",
  },
});

export const slideHeaderTitleStyle: SxProps = {
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flexShrink: 1,
  flexGrow: 0,
  width: "80%",
  display: "block",
  maxHeight: "100%",
};
