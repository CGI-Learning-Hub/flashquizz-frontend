import { Box, IconButton, SxProps, styled } from "@cgi-learning-hub/ui";

import { StyledAudioProps, StyledMediaFileProps } from "./types";

export const FilePreviewContainer = styled(Box, {
  shouldForwardProp: prop => !["isAudio", "isIntoPreview", "isFullsize"].includes(prop as string),
})<StyledMediaFileProps & { isIntoPreview?: boolean; isFullsize?: boolean }>(
  ({ isAudio, isIntoPreview, isFullsize }) => ({
    display: "flex",
    height: isAudio ? "auto" : "100%",
    width: isAudio && isIntoPreview ? "100%" : isFullsize ? "80%" : "60%", // Plus large pour audio en preview
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  }),
);

export const StyledIconButton = styled(IconButton, {
  shouldForwardProp: prop => prop !== "isAudio",
})<StyledMediaFileProps>(({ isAudio }) => ({
  position: "absolute",
  right: "-36px",
  top: isAudio ? "7px" : "-10px",
}));

export const videoStyle: SxProps = {
  objectFit: "contain",
  width: "100%",
};

export const StyledAudio = styled("audio", {
  shouldForwardProp: prop => !["isIntoPreview", "isClickable"].includes(prop as string),
})<StyledAudioProps>(({ isIntoPreview, isClickable }) => ({
  width: "100%",
  pointerEvents: isClickable ? "auto" : "none",
  transform: isIntoPreview ? "scale(0.4)" : "scale(1)",
}));
