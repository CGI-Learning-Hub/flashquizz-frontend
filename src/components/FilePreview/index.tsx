import { Box } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { MediaType } from "@/core/enum/mediaType";
import { fileUrl } from "@/core/utils";

import { FilePreviewContainer, StyledAudio, StyledIconButton, videoStyle } from "./style";
import { IPreviewFileProps } from "./types";

export const FilePreview: FC<IPreviewFileProps> = ({
  question: { mediaFile, mediaType, completeMediaType },
  handleReset,
  isIntoSlidePreview,
  isFullsize = false,
}) => {
  const { t } = useTranslation();

  if (!mediaFile || !mediaType) return null;

  const questionFileUrl = fileUrl(mediaFile);

  return (
    <FilePreviewContainer
      isAudio={mediaType === MediaType.AUDIO}
      isIntoPreview={!!isIntoSlidePreview}
      isFullsize={isFullsize}>
      {mediaType.startsWith(MediaType.IMAGE) ? (
        // <Box component="img" src={questionFileUrl} alt="Preview" sx={nonAudioStyle} position="relative" />
        <img
          style={{ width: "auto", height: "100%", objectFit: "contain", position: "relative" }}
          src={questionFileUrl}
          alt="Preview"
        />
      ) : mediaType.startsWith(MediaType.VIDEO) ? (
        <Box component="video" controls={!!handleReset || !isIntoSlidePreview} sx={videoStyle}>
          <source src={questionFileUrl} type={completeMediaType ?? "video/mp4"} />
          {t("flashquizz.slide.presentation.message.information.multimedia", { media: "video" })}
        </Box>
      ) : (
        <StyledAudio controls isClickable={!!handleReset || !isIntoSlidePreview} isIntoPreview={!!isIntoSlidePreview}>
          <source src={questionFileUrl} type={completeMediaType ?? "audio/mpeg"} />
          {t("flashquizz.slide.presentation.message.information.multimedia", { media: "audio" })}
        </StyledAudio>
      )}
      {!!handleReset && (
        <StyledIconButton onClick={handleReset} disableRipple={true} isAudio={mediaType === MediaType.AUDIO}>
          <CloseIcon />
        </StyledIconButton>
      )}
    </FilePreviewContainer>
  );
};
