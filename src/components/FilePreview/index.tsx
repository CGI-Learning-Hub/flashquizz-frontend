import { Box } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { MEDIA_TYPE } from "@/core/enum/mediaType";
import { fileUrl } from "@/core/utils";

import { FilePreviewContainer, StyledAudio, StyledIconButton, nonAudioStyle } from "./style";
import { PreviewFileProps } from "./types";

export const FilePreview: FC<PreviewFileProps> = ({
  question: { mediaFile, mediaType, completeMediaType },
  handleReset,
  isIntoSlidePreview,
}) => {
  const { t } = useTranslation();

  if (!mediaFile || !mediaType) return null;

  const questionFileUrl = fileUrl(mediaFile);

  return (
    <FilePreviewContainer isAudio={mediaType === MEDIA_TYPE.AUDIO}>
      {mediaType === MEDIA_TYPE.IMAGE ? (
        <Box component="img" src={questionFileUrl} alt="Preview" sx={nonAudioStyle} position="relative" />
      ) : mediaType === MEDIA_TYPE.VIDEO ? (
        <Box component="video" controls={!!handleReset || !isIntoSlidePreview} sx={nonAudioStyle}>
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
        <StyledIconButton onClick={handleReset} disableRipple={true} isAudio={mediaType === MEDIA_TYPE.AUDIO}>
          <CloseIcon />
        </StyledIconButton>
      )}
    </FilePreviewContainer>
  );
};
