import { Box } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FILE_TYPE } from "@/core/enum/file_type";

import { containerPreviewStyle, iconButtonStyle, videoStyle } from "./style";
import { PreviewFileProps } from "./types";

export const PreviewFile: FC<PreviewFileProps> = ({ question, previewUrl, onReset }) => {
  const { t } = useTranslation();

  if (!question || !previewUrl || question.mediaFile === "" || question.mediaType === "") return null;

  const fileType = (question?.mediaType?.split("/")[0] as FILE_TYPE) ?? "image";
  const isImage = fileType === FILE_TYPE.IMAGE;
  const isVideo = fileType === FILE_TYPE.VIDEO;
  const isAudio = fileType === FILE_TYPE.AUDIO;
  if (!isImage && !isVideo && !isAudio) return null;

  return (
    <>
      <Box sx={containerPreviewStyle}>
        {isImage && (
          <>
            <Box
              component="img"
              src={previewUrl}
              alt="Preview"
              style={{
                objectFit: "contain",
                height: "100%",
                position: "absolute",
                width: "auto",
              }}
            />
            <IconButton onClick={onReset} disableRipple={true} sx={iconButtonStyle}>
              <CloseIcon />
            </IconButton>
          </>
        )}
        {isVideo && (
          <>
            <video controls style={videoStyle}>
              <source src={previewUrl} type={question?.mediaType ?? "video/mp4"} />
              {t("flashquizz.slide.presentation.message.information.multimedia", { media: "video" })}
            </video>
            <IconButton onClick={onReset} disableRipple={true} sx={iconButtonStyle}>
              <CloseIcon />
            </IconButton>
          </>
        )}
        {isAudio && (
          <>
            <audio controls style={{ width: "60%" }}>
              <source src={previewUrl} type={question.mediaType ?? "audio/mpeg"} />
              {t("flashquizz.slide.presentation.message.information.multimedia", { media: "audio" })}
            </audio>
            <IconButton onClick={onReset} disableRipple={true}>
              <CloseIcon />
            </IconButton>
          </>
        )}
      </Box>
    </>
  );
};
