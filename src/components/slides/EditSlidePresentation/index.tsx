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
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { Question } from "@/types/model/Question.model";

import { addZoneStyle, iconButtonStyle, mediaStyle, paperStyle } from "./style";

export const EditSlidePresentation: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, hasUploadFile, setCurrentQuestion, setCurrentQuestionFile, setHasUploadFile } =
    useCurrentSlideProvider();
  const { openModal } = useModalProvider();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();
  const [localText, setLocalText] = useState<string>(currentQuestion?.questionText || "");
  const [localTitle, setLocalTitle] = useState<string>(currentQuestion?.title || "");
  const [hasTextZone, setHasTextZone] = useState<boolean>(!!currentQuestion?.questionText);
  const [hasMediaZone, setHasMediaZone] = useState<boolean>(
    currentQuestion?.questionText === "" && !!currentQuestion?.mediaFile,
  );

  useEffect(() => {
    if (currentQuestion?.type === QUESTION_TYPE.PRESENTATION) {
      setLocalTitle(currentQuestion?.title ?? "");
      setLocalText(currentQuestion?.questionText ?? "");
      setHasTextZone(currentQuestion?.questionText !== "");
      setHasMediaZone(currentQuestion?.questionText === "" && !!currentQuestion?.mediaFile);
    }
  }, [currentQuestion]);

  if (!currentQuestion) {
    return null;
  }

  const handleChange = <K extends keyof Question>(field: K, value: Question[K]) => {
    setCurrentQuestion({
      ...currentQuestion,
      [field]: value,
    });
  };

  const createMediaZone = () => {
    setHasMediaZone(true);
    setIsModalOpen(false);
  };

  const deleteMediaZone = () => {
    setHasMediaZone(false);
    handleReset();
  };

  const createTextZone = () => {
    setHasTextZone(true);
    setIsModalOpen(false);
  };

  const deleteTextZone = () => {
    setHasTextZone(false);
    setCurrentQuestion({
      ...currentQuestion,
      questionText: "",
      mediaType: null,
    });
  };

  const handleDrop = (file: File | null) => {
    if (file) {
      setHasUploadFile(true);
      setCurrentQuestion({
        ...currentQuestion,
        mediaFile: file ? file.name : null,
        completeMediaType: file ? file.type : null,
      });
      setCurrentQuestionFile(file);
    }
  };

  const handleErrorSizeFile = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0)
      toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
  };

  const handleReset = () => {
    setHasMediaZone(false);
    setCurrentQuestion({
      ...currentQuestion,
      mediaFile: null,
      mediaType: null,
    });
    setCurrentQuestionFile(null);
  };

  const handleDeleteQuestion = () => {
    openModal(ModalEnum.DELETE_QUESTION);
  };

  return (
    <Paper elevation={4} sx={paperStyle}>
      <Box display="flex" alignItems="flex-end" gap="0.5rem">
        <QuestionIcon questionType={currentQuestion.type} color="secondary" />
        <TextField
          color="primary"
          variant="standard"
          label={t("flashquizz.title")}
          fullWidth
          value={localTitle}
          onChange={event => setLocalTitle(event.target.value)}
          onBlur={e => handleChange("title", e.target.value)}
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
            onClick={() => setIsModalOpen(true)}>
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
            value={localText}
            onChange={event => setLocalText(event.target.value)}
            onBlur={() => handleChange("questionText", localText)}
            helperText={t("flashquizz.slide.presentation.text.info", {
              nbCharacters: localText.length,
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
          <IconButton onClick={deleteTextZone} disableRipple={true} sx={iconButtonStyle}>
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
          ) : !hasUploadFile && currentQuestion.mediaFile ? (
            <FilePreview question={currentQuestion} handleReset={handleReset} />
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
        onClose={() => setIsModalOpen(false)}
        createTextZone={createTextZone}
        createMediaZone={createMediaZone}
      />
    </Paper>
  );
};
