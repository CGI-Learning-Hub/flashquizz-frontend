import { SxProps } from "@cgi-learning-hub/ui";

export const slideTypoStyle: SxProps = {
  textAlign: "center",
  textOverflow: "ellipsis",
  minWidth: 0,
  overflow: "hidden",
  flexGrow: 1,
  whiteSpace: "normal",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
};

export const filePreviewWrapperStyle = (large: boolean): SxProps => ({
  width: large ? "65cqw" : "55cqw",
  height: large ? "37cqw" : "30cqw",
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
    objectFit: "contain !important",
  },
});
