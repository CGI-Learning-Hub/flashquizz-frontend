import { Box, Button, Dropzone, IconButton, Loader, TextField } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CloseIcon from "@mui/icons-material/Close";
import { FC, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { PreviewFile } from "@/components/PreviewFile";
import { iconButtonStyle } from "@/components/PreviewFile/style";
import { ChooseZoneModal } from "@/components/modals/ChooseZoneModal";
import { Slide } from "@/components/slides/Slide";
import { MAX_CHARACTERS_QUESTION_TEXT } from "@/core/const";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { Question } from "@/types/model/Question.model";

import { TitleIconWrapper, titleWrapperSx } from "../SlideQuestion/style";
import { icon } from "../SlideQuestion/utils";
import { addZoneStyle, mediaStyle } from "./style";
import { SlidePresentationProps } from "./types";

export const SlidePresentation: FC<SlidePresentationProps> = () => {
  const { t } = useTranslation();
  const {
    currentQuestion,
    hasTextZone,
    hasMediaZone,
    hasUploadFile,
    setCurrentQuestion,
    setCurrentQuestionFile,
    setHasTextZone,
    setHasMediaZone,
    setHasUploadFile,
  } = useCurrentSlideProvider();
  const [openModal, setOpenModal] = useState(false);
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();

  if (!currentQuestion) {
    return null;
  }

  const handleChange = <K extends keyof Question>(field: K, value: Question[K]) => {
    if (field === "questionText" && typeof value === "string") {
      if (value.length <= MAX_CHARACTERS_QUESTION_TEXT) {
        setCurrentQuestion({
          ...currentQuestion,
          [field]: value,
        });
      }
    } else {
      setCurrentQuestion({
        ...currentQuestion,
        [field]: value,
      });
    }
  };

  const createMediaZone = () => {
    setHasMediaZone(true);
    setOpenModal(false);
  };

  const deleteMediaZone = () => {
    setHasMediaZone(false);
    onReset();
  };

  const createTextZone = () => {
    setHasTextZone(true);
    setOpenModal(false);
  };

  const deleteTextZone = () => {
    setHasTextZone(false);
    setCurrentQuestion({
      ...currentQuestion,
      questionText: "",
    });
  };

  const handleDrop = (file: File | null) => {
    if (file) {
      setHasUploadFile(true);
      setCurrentQuestion({
        ...currentQuestion,
        mediaFile: file ? file.name : "",
        mediaType: file ? file.type : "",
      });
      setCurrentQuestionFile(file);
    }
  };

  const handleErrorSizeFile = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0)
      toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
  };

  const onReset = () => {
    setHasMediaZone(false);
    setCurrentQuestion({
      ...currentQuestion,
      mediaFile: "",
      mediaType: "",
    });
    setCurrentQuestionFile(null);
  };
  return (
    <Slide hasDeleteButton={true}>
      <Box sx={titleWrapperSx}>
        <TitleIconWrapper>{icon(currentQuestion.type)}</TitleIconWrapper>
        <TextField
          color="primary"
          variant="standard"
          label={t("flashquizz.title")}
          fullWidth
          defaultValue={currentQuestion.title}
          onBlur={e => handleChange("title", e.target.value)}
        />
      </Box>
      {!hasTextZone && !hasMediaZone && (
        <Box sx={addZoneStyle}>
          <Button color="primary" variant="contained" startIcon={<AddCircleIcon />} onClick={() => setOpenModal(true)}>
            {t("flashquizz.slide.create.zone")}
          </Button>
        </Box>
      )}
      {hasTextZone && (
        <Box>
          <TextField
            color="primary"
            label={t("flashquizz.modal.add.zone.text")}
            fullWidth
            multiline
            minRows={6}
            maxRows={20}
            sx={{ mt: 2 }}
            value={currentQuestion?.questionText || ""}
            defaultValue={currentQuestion.questionText}
            onChange={e => handleChange("questionText", e.target.value)}
            helperText={t(`${currentQuestion?.questionText?.length || 0}/${MAX_CHARACTERS_QUESTION_TEXT} caractères `)}
          />
          <IconButton
            onClick={deleteTextZone}
            disableRipple={true}
            sx={{
              position: "absolute",
            }}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      {hasMediaZone && (
        <Box sx={mediaStyle}>
          {!currentQuestion.mediaFile ? (
            <>
              <Dropzone
                information={t("flashquizz.slide.presentation.media.information")}
                onDrop={files => handleDrop(files[0])}
                multiple={false}
                maxSize={Number(environment.maxSizeFile)}
                width="100%"
                height="100%"
                onDropRejected={handleErrorSizeFile}
              />
              <IconButton onClick={deleteMediaZone} disableRipple={true} sx={iconButtonStyle}>
                <CloseIcon />
              </IconButton>
            </>
          ) : !hasUploadFile && currentQuestion.mediaFile !== "" ? (
            <PreviewFile
              question={currentQuestion}
              previewUrl={
                currentQuestion?.mediaFile
                  ? process.env.NEXT_PUBLIC_API_SERVER + "/files/" + currentQuestion.mediaFile
                  : null
              }
              onReset={onReset}
            />
          ) : (
            <Loader />
          )}
        </Box>
      )}

      <ChooseZoneModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        createTextZone={createTextZone}
        createMediaZone={createMediaZone}
      />
    </Slide>
  );
};
