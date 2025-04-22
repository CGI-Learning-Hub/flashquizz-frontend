import { Box, Button, Dropzone, IconButton, Loader, Paper, TextField } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { FC, useEffect, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { FilePreview } from "@/components/FilePreview";
import { QuestionIcon } from "@/components/QuestionIcon";
import { ChooseZoneModal } from "@/components/modals/ChooseZoneModal";
import { AllModalContainer } from "@/containers/AllModalContainer";
import { MAX_CHARACTERS_QUESTION_TEXT, MAX_LENGTH_QUESTION } from "@/core/const";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";

import { addZoneStyle, iconButtonStyle, mediaStyle, paperStyle } from "./style";
import { EditSlidePresentationProps } from "./types";

export const EditSlidePresentation: FC<EditSlidePresentationProps> = ({ question }) => {
  const { t } = useTranslation();
  const {
    hasUploadFile,
    handleTitleChange,
    handleTitleBlur,
    handleQuestionTextChange,
    handleDeleteQuestionText,
    handleQuestionTextBlur,
    handleFileChange,
    setHasUploadFile,
    currentQuestionInputs,
  } = useCurrentSlideProvider();
  const { openModal } = useModalProvider();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();
  const [hasTextZone, setHasTextZone] = useState<boolean>(!!question.questionText);
  const [hasMediaZone, setHasMediaZone] = useState<boolean>(!!question.mediaFile);

  const handleCreateMediaZone = () => {
    setHasMediaZone(true);
    setIsModalOpen(false);
  };

  const handleDeleteMediaZone = () => {
    setHasMediaZone(false);
  };

  const createTextZone = () => {
    setHasTextZone(true);
    setIsModalOpen(false);
  };

  const handleDeleteTextZone = () => {
    setHasTextZone(false);
    handleDeleteQuestionText();
  };

  const handleDrop = (file: File | null) => {
    if (file) {
      handleFileChange(file);
      setHasUploadFile(true);
    }
  };

  const handleErrorSizeFile = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0)
      toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
  };

  const handleDeleteFile = () => {
    handleFileChange(null);
  };

  const handleDeleteQuestion = () => {
    openModal(ModalEnum.DELETE_QUESTION);
  };

  useEffect(() => {
    setHasTextZone(!!question.questionText);
    setHasMediaZone(!!question.mediaFile);
    return;
  }, [question]);

  return (
    <Paper elevation={4} sx={paperStyle}>
      <Box display="flex" alignItems="flex-end" gap="0.5rem">
        <QuestionIcon questionType={question.type} color="secondary" />
        <TextField
          color="primary"
          variant="standard"
          label={t("flashquizz.title")}
          fullWidth
          value={currentQuestionInputs?.title}
          onChange={handleTitleChange}
          onBlur={handleTitleBlur}
          slotProps={{
            htmlInput: { maxLength: MAX_LENGTH_QUESTION },
          }}
        />
      </Box>
      {!hasTextZone && !hasMediaZone && (
        <Box sx={addZoneStyle}>
          <Button
            color="primary"
            variant="contained"
            startIcon={<AddCircleIcon />}
            onClick={() => {
              setIsModalOpen(true);
            }}>
            {t("flashquizz.slide.create.zone")}
          </Button>
        </Box>
      )}
      {hasTextZone && (
        <Box sx={{ position: "relative" }}>
          <TextField
            color="primary"
            label={t("flashquizz.modal.add.zone.text")}
            fullWidth
            multiline
            minRows={6}
            maxRows={10}
            value={currentQuestionInputs?.questionText}
            onChange={handleQuestionTextChange}
            onBlur={handleQuestionTextBlur}
            helperText={t("flashquizz.slide.presentation.text.info", {
              nbCharacters: currentQuestionInputs?.questionText.length,
              maxCharacters: MAX_CHARACTERS_QUESTION_TEXT,
            })}
            slotProps={{
              htmlInput: {
                maxLength: MAX_CHARACTERS_QUESTION_TEXT,
                style: {
                  flexGrow: 1, // prend la hauteur de son parent
                  overflowY: "auto", // active le scroll lorsque le contenu dépasse la hauteur
                },
              },
            }}
          />
          <IconButton onClick={handleDeleteTextZone} disableRipple sx={iconButtonStyle}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      {hasMediaZone && (
        <Box sx={mediaStyle}>
          {!question.mediaFile ? (
            <>
              <Dropzone
                information={t("flashquizz.slide.presentation.media.information")}
                onDrop={files => {
                  handleDrop(files[0]);
                }}
                multiple={false}
                maxSize={Number(environment.maxSizeFile)}
                width="100%"
                height="100%"
                onDropRejected={handleErrorSizeFile}
              />
              <IconButton onClick={handleDeleteMediaZone} disableRipple={true} sx={iconButtonStyle}>
                <CloseIcon />
              </IconButton>
            </>
          ) : !hasUploadFile && question.mediaFile ? (
            <FilePreview question={question} handleReset={handleDeleteFile} />
          ) : (
            <Loader />
          )}
        </Box>
      )}
      <Box display="flex" justifyContent="flex-end">
        <Button variant="outlined" color="primary" startIcon={<DeleteIcon />} onClick={handleDeleteQuestion}>
          {t("flashquizz.delete")}
        </Button>
      </Box>
      <AllModalContainer />
      <ChooseZoneModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
        }}
        createTextZone={createTextZone}
        createMediaZone={handleCreateMediaZone}
      />
    </Paper>
  );
};
