import { Box, IconButton, SxProps, styled } from "@cgi-learning-hub/ui";

import { StyledAudioProps, StyledMediaFileProps } from "./types";

export const FilePreviewContainer = styled(Box, {
  shouldForwardProp: prop => prop !== "isAudio",
})<StyledMediaFileProps>(({ isAudio }) => ({
  display: "flex",
  height: isAudio ? "auto" : "100%",
  width: isAudio ? "60%" : "auto",
  position: "relative",
  justifyContent: "center",
  alignItems: "center",
}));

export const StyledIconButton = styled(IconButton, {
  shouldForwardProp: prop => prop !== "isAudio",
})<StyledMediaFileProps>(({ isAudio }) => ({
  position: "absolute",
  right: "-36px",
  top: isAudio ? "7px" : "-10px",
}));

export const nonAudioStyle: SxProps = {
  objectFit: "contain",
  height: "100%",
  width: "auto",
};

export const StyledAudio = styled("audio", {
  shouldForwardProp: prop => !["isIntoPreview", "isClickable"].includes(prop as string),
})<StyledAudioProps>(({ isIntoPreview, isClickable }) => ({
  width: "100%",
  pointerEvents: isClickable ? "auto" : "none",
  transform: isIntoPreview ? "scale(0.2)" : "scale(1)",
}));
