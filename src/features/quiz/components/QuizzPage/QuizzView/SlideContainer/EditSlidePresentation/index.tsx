import { Box, Button, Dropzone, IconButton, Loader, Paper, TextField } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { ChangeEvent, FC, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { AllModalContainer } from "@/features/quiz/components/HomePage/MainView/AllModalContainer";
import { ChooseZoneModal } from "@/features/quiz/components/QuizzPage/QuizzView/SlideContainer/EditSlidePresentation/ChooseZoneModal";
import { useDefaultChoices } from "@/features/quiz/hooks/useDefaultChoices";
import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { useModalProvider } from "@/features/quiz/providers/ModalProvider";
import { ModalEnum } from "@/features/quiz/providers/ModalProvider/enums";
import { isInitialQuestion, transformQuestionText } from "@/features/quiz/utils";
import { FilePreview } from "@/shared/components/FilePreview";
import { QuestionIcon } from "@/shared/components/QuestionIcon";
import { MAX_CHARACTERS_PER_LINE, MAX_LENGTH_QUESTION, MAX_LINES_QUESTION_TEXT } from "@/shared/consts";
import { useEnvironment } from "@/shared/providers/EnvironmentProvider";

import { addZoneStyle, iconButtonStyle, mediaStyle, paperStyle, textFieldStyleWrapperStyle } from "./style";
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
    handleDeleteCurrentQuestion,
  } = useCurrentSlideProvider();
  const { openModal } = useModalProvider();
  const { defaultMultipleChoices, defaultBooleanChoices, defaultUniqueChoices, defaultPresentationChoices } =
    useDefaultChoices();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();
  const [hasTextZone, setHasTextZone] = useState<boolean>(!!question.questionText);
  const [hasMediaZone, setHasMediaZone] = useState<boolean>(!!question.mediaFile);
  const [localTitle, setLocalTitle] = useState<string>(currentQuestionInputs?.title || "");
  const [localQuestionText, setLocalQuestionText] = useState<string>(currentQuestionInputs?.questionText || "");

  const [cursorPosition, setCursorPosition] = useState<number>(0);
  const questionTextInputRef = useRef<HTMLInputElement>(null);
  const shouldRestoreCursor = useRef<boolean>(false);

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
    if (
      isInitialQuestion(
        question,
        defaultMultipleChoices,
        defaultBooleanChoices,
        defaultUniqueChoices,
        defaultPresentationChoices,
      )
    ) {
      return void handleDeleteCurrentQuestion();
    }
    openModal(ModalEnum.DELETE_QUESTION);
  };

  const handleLocalQuestionTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = transformQuestionText(event.target.value);
    const currentCursorPosition = event.target.selectionStart || 0;

    setCursorPosition(currentCursorPosition);
    shouldRestoreCursor.current = true;

    setLocalQuestionText(value);
    handleQuestionTextChange(value);
  };

  const handleLocalTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setLocalTitle(value);
    handleTitleChange(value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      event.key === "ArrowUp" ||
      event.key === "ArrowDown" ||
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight" ||
      event.key === "Home" ||
      event.key === "End" ||
      event.key === "PageUp" ||
      event.key === "PageDown" ||
      event.key === "Backspace" ||
      event.key === "Delete" ||
      event.key === "Tab" ||
      event.key === "Escape"
    ) {
      return;
    }

    const currentValue = (event.target as HTMLInputElement).value;
    const cursorPos = (event.target as HTMLInputElement).selectionStart || 0;

    const newValue =
      event.key === "Enter"
        ? currentValue.slice(0, cursorPos) + "\n" + currentValue.slice(cursorPos)
        : event.key.length === 1
          ? currentValue.slice(0, cursorPos) + event.key + currentValue.slice(cursorPos)
          : currentValue;

    if (event.key !== "Enter" && event.key.length !== 1) {
      return;
    }

    const lines = newValue.split("\n");
    const nbLines = lines.length;
    const maxCharacters = lines.reduce((max, line) => Math.max(max, line.length), 0);

    if (nbLines > MAX_LINES_QUESTION_TEXT) {
      event.preventDefault();
      return;
    }

    if (event.key.length === 1 && event.key !== " ") {
      const currentLines = currentValue.split("\n");
      const lineIndex = currentValue.substring(0, cursorPos).split("\n").length - 1;
      const currentLine = currentLines[lineIndex] || "";

      if (currentLine.length >= MAX_CHARACTERS_PER_LINE) {
        if (currentLines.length >= MAX_LINES_QUESTION_TEXT) {
          event.preventDefault();
          return;
        }

        event.preventDefault();
        const newValueWithLineBreak =
          currentValue.slice(0, cursorPos) + "\n" + event.key + currentValue.slice(cursorPos);

        setLocalQuestionText(newValueWithLineBreak);
        handleQuestionTextChange(newValueWithLineBreak);

        setTimeout(() => {
          if (questionTextInputRef.current) {
            const newCursorPos = cursorPos + 2;
            questionTextInputRef.current.setSelectionRange(newCursorPos, newCursorPos);
          }
        }, 0);

        return;
      }
    }

    if (maxCharacters > MAX_CHARACTERS_PER_LINE) {
      event.preventDefault();
    }
  };

  useLayoutEffect(() => {
    if (questionTextInputRef.current && shouldRestoreCursor.current && hasTextZone) {
      const input = questionTextInputRef.current;
      input.setSelectionRange(cursorPosition, cursorPosition);
      shouldRestoreCursor.current = false;
    }
  }, [localQuestionText, cursorPosition, hasTextZone]);

  useEffect(() => {
    setLocalTitle(question.title);
    setLocalQuestionText(question.questionText);
  }, [question.id]);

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
          value={localTitle}
          onChange={handleLocalTitleChange}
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
        <Box sx={textFieldStyleWrapperStyle}>
          <TextField
            color="primary"
            label={t("flashquizz.modal.add.zone.text")}
            fullWidth
            multiline
            value={localQuestionText}
            onChange={handleLocalQuestionTextChange}
            onKeyDown={handleKeyDown}
            onBlur={handleQuestionTextBlur}
            inputRef={questionTextInputRef}
            sx={{
              height: "100%",
              "& .MuiOutlinedInput-root": {
                height: "100%",
                alignItems: "flex-start",
              },
              "& .MuiOutlinedInput-input": {
                height: "100% !important",
                overflow: "auto !important",
                overflowY: "auto !important",
              },
            }}
            slotProps={{
              htmlInput: {
                style: {
                  fontSize: "1.3rem",
                  height: "100%",
                  overflow: "auto",
                  overflowY: "auto",
                  resize: "none",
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
      <Box display="flex" justifyContent="flex-end" marginTop={hasTextZone ? "auto" : "0"}>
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
