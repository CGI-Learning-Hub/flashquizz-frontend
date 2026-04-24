import { SxProps } from "@cgi-learning-hub/ui";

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

export const wordCloudWithMediaContainerStyle: SxProps = {
  display: "grid",
  gridTemplateColumns: "20% 1fr",
  gap: "2cqw",
  width: "100%",
  alignItems: "center",
};

export const wordCloudWithMediaLeftPanelStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "1cqw",
  transform: "translateY(-40%) translateX(45%)",
};

export const wordCloudWithMediaImageBoxStyle: SxProps = {
  width: "100%",
  maxHeight: "30cqw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  "& img": {
    maxWidth: "100%",
    maxHeight: "30cqw",
    objectFit: "contain",
  },
};

export const wordCloudWithMediaRightPanelStyle: SxProps = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  transform: "translateY(-1%) translateX(18%)",
};

export const wordCloudNoMediaContainerStyle: SxProps = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

export const wordCloudNoMediaBoxStyle: SxProps = {
  width: "100%",
  height: "30cqw",
  transform: "translateY(-55%) translateX(6%)",
};

export const mediaFileStackStyle: SxProps = {
  width: "100%",
  maxHeight: "35cqw",
  objectFit: "contain",
  overflow: "hidden",
};

export const backgroundSlideBoxStyle: SxProps = {
  position: "absolute",
  right: 0,
  top: 0,
  bottom: 0,
  width: "22cqw",
};

export const backgroundSlideInnerStackStyle: SxProps = {
  position: "relative",
  height: "100%",
  padding: "2.3cqw 2.7cqw",
};
