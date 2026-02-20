import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormGroup,
  ImagePicker,
  InputLabel,
  Loader,
  MenuItem,
  Paper,
  Select,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@cgi-learning-hub/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import { ChangeEvent, FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { AllModalContainer } from "@/features/quiz/components/HomePage/MainView/AllModalContainer";
import { ACCEPTED_IMAGE_TYPES } from "@/features/quiz/components/HomePage/MainView/AllModalContainer/CreateQuizzModal/utils";
import { useDefaultChoices } from "@/features/quiz/hooks/useDefaultChoices";
import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { useModalProvider } from "@/features/quiz/providers/ModalProvider";
import { ModalEnum } from "@/features/quiz/providers/ModalProvider/enums";
import { isInitialQuestion } from "@/features/quiz/utils";
import { QuestionIcon } from "@/shared/components/QuestionIcon";
import { MAX_LENGTH_QUESTION, timeOptions } from "@/shared/consts";
import { QuestionType } from "@/shared/enums/questionType";
import { useEnvironment } from "@/shared/providers/EnvironmentProvider";
import { fileUrl } from "@/shared/utils/fileUrl";

import { BooleanChoice } from "./choices/BooleanChoice";
import { MultipleChoice } from "./choices/MultipleChoice";
import { UniqueChoice } from "./choices/UniqueChoice";
import { formControlSx, imageAndResponsesContainerStyle, paperStyle } from "./style";
import { IEditSlideQuestionProps, ITimeOption } from "./types";

export const EditSlideQuestion: FC<IEditSlideQuestionProps> = ({ question }) => {
  const { t } = useTranslation();

  const {
    hasUploadFile,
    currentQuestionInputs,
    handleFileChange,
    handlePointsChange,
    handlePollChange,
    handleQuestionTextChange,
    handleTitleBlur,
    handleTitleChange,
    handleTimeChange,
    handleQuestionTextBlur,
    handleDeleteCurrentQuestion,
  } = useCurrentSlideProvider();
  const { openModal } = useModalProvider();
  const environment = useEnvironment();
  const { defaultMultipleChoices, defaultBooleanChoices, defaultUniqueChoices, defaultPresentationChoices } =
    useDefaultChoices();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();
  const [localTitle, setLocalTitle] = useState<string>(currentQuestionInputs?.title || "");
  const [localQuestionText, setLocalQuestionText] = useState<string>(currentQuestionInputs?.questionText || "");
  const titleInputRef = useRef<HTMLInputElement>(null);
  const questionTextInputRef = useRef<HTMLInputElement>(null);

  const handleError = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0) {
      const rejection = fileRejections[0];
      const isSizeError = rejection.errors.some(error => error.code === "file-too-large");

      if (isSizeError) {
        toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
      } else {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
      }
    }
  };

  const handleDelete = () => {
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

  const handleLocalTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setLocalTitle(value);
    handleTitleChange(value);
  };

  const handleLocalQuestionTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setLocalQuestionText(value);
    handleQuestionTextChange(value);
  };

  const handleTitleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      questionTextInputRef.current?.focus();
    }
  };

  const handleQuestionTextKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const firstChoiceInput = document.querySelector<HTMLInputElement>('input[id^="choice-input-"]');
      firstChoiceInput?.focus();
    }
  };

  useEffect(() => {
    setLocalTitle(question.title);
    setLocalQuestionText(question.questionText);
  }, [question.id, question.type]);

  return (
    <Paper elevation={4} sx={paperStyle}>
      <Box display="flex" alignItems="flex-end" gap="0.5rem">
        <QuestionIcon questionType={question.type} color="secondary" />
        <TextField
          inputRef={titleInputRef}
          color="primary"
          variant="standard"
          label={t("flashquizz.title")}
          fullWidth
          value={localTitle}
          onChange={handleLocalTitleChange}
          onBlur={handleTitleBlur}
          onKeyDown={handleTitleKeyDown}
          slotProps={{ htmlInput: { maxLength: 100 } }}
        />
      </Box>
      <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
        <FormControl sx={formControlSx}>
          <InputLabel id="time-select-label">{t("flashquizz.slide.question.timer.label")}</InputLabel>
          <Select
            labelId="time-select-label"
            id="time-select"
            label={t("flashquizz.slide.question.timer.label")}
            value={question.time}
            onChange={handleTimeChange}>
            {timeOptions.map((time: ITimeOption) => (
              <MenuItem key={time.value} value={time.value}>
                {t(time.i18nKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormGroup row>
          <Tooltip title={t("flashquizz.slide.question.poll.tooltip")} arrow placement="top">
            <FormControlLabel
              control={<Switch checked={question.poll} onChange={handlePollChange} />}
              label={t("flashquizz.slide.question.poll")}
              labelPlacement="start"
            />
          </Tooltip>
          {!question.poll && (
            <Tooltip title={t("flashquizz.slide.question.points.tooltip")} arrow placement="top">
              <FormControlLabel
                control={<Switch checked={question.scoreable} onChange={handlePointsChange} />}
                label={t("flashquizz.slide.question.points")}
                labelPlacement="start"
              />
            </Tooltip>
          )}
        </FormGroup>
      </Box>
      <Box>
        <TextField
          inputRef={questionTextInputRef}
          color="primary"
          variant="outlined"
          label={t("flashquizz.slide.question.label")}
          fullWidth
          value={localQuestionText}
          onChange={handleLocalQuestionTextChange}
          onBlur={handleQuestionTextBlur}
          onKeyDown={handleQuestionTextKeyDown}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH_QUESTION } }}
        />
      </Box>
      <Box sx={imageAndResponsesContainerStyle}>
        <Box>
          <Typography gutterBottom fontSize=".9rem" fontWeight="600" color="text.secondary">
            {t("flashquizz.slide.question.add.image")}
          </Typography>
          {!hasUploadFile ? (
            <ImagePicker
              onFileChange={handleFileChange}
              information={t("flashquizz.slide.question.media.information")}
              initialFile={fileUrl(question.mediaFile)}
              maxSize={Number(environment.maxSizeFile)}
              onDropRejected={handleError}
              accept={ACCEPTED_IMAGE_TYPES}
            />
          ) : (
            <Box height={10} width={10} display="flex" justifyContent="center" alignItems="center">
              <Loader />
            </Box>
          )}
        </Box>
        <Box flex="1">
          {question.type === QuestionType.MULTIPLE && <MultipleChoice />}
          {question.type === QuestionType.UNIQUE && <UniqueChoice />}
          {question.type === QuestionType.BOOLEAN && <BooleanChoice />}
        </Box>
      </Box>
      <Box display="flex" justifyContent="flex-end">
        <Button variant="outlined" color="primary" startIcon={<DeleteIcon />} onClick={handleDelete}>
          {t("flashquizz.delete")}
        </Button>
      </Box>
      <AllModalContainer />
    </Paper>
  );
};
