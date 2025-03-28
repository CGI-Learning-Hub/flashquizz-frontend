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
  Typography,
} from "@cgi-learning-hub/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import { FC, useEffect, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { QuestionIcon } from "@/components/QuestionIcon";
import { AllModalContainer } from "@/containers/AllModalContainer";
import { timeOptions } from "@/core/const";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { Question } from "@/types/model/Question.model";

import { formControlSx, imageAndResponsesContainerStyle, paperStyle } from "./style";
import { TimeOption } from "./types";
import { questionType } from "./utils";

export const EditSlideQuestion: FC = () => {
  const { t } = useTranslation();

  const { currentQuestion, setCurrentQuestion, setCurrentQuestionFile, hasUploadFile, setHasUploadFile } =
    useCurrentSlideProvider();
  const { openModal } = useModalProvider();
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();

  const [localTitle, setLocalTitle] = useState<string>(currentQuestion?.title ?? "");
  const [localQuestionText, setLocalQuestionText] = useState(currentQuestion?.questionText ?? "");

  useEffect(() => {
    setLocalTitle(currentQuestion?.title ?? "");
    setLocalQuestionText(currentQuestion?.questionText ?? "");
    if (currentQuestion?.mediaFile?.startsWith("resteasy-reactive")) {
      setHasUploadFile(false);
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

  const handleFile = (fileEmit: File | null) => {
    if (fileEmit) {
      setHasUploadFile(true);
    }
    setCurrentQuestionFile(fileEmit);
    setCurrentQuestion({
      ...currentQuestion,
      mediaFile: fileEmit ? fileEmit.name : "",
    });
  };

  const handleError = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0)
      toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
  };

  const handleDelete = () => {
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
          onChange={e => setLocalTitle(e.target.value)}
          onBlur={() => handleChange("title", localTitle)}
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
            value={currentQuestion.time}
            onChange={e => handleChange("time", Number(e.target.value))}>
            {timeOptions.map((time: TimeOption) => (
              <MenuItem key={time.value} value={time.value}>
                {t(time.i18nKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormGroup row>
          <FormControlLabel
            control={<Switch checked={currentQuestion.poll} onChange={e => handleChange("poll", e.target.checked)} />}
            label={t("flashquizz.slide.question.poll")}
            labelPlacement="start"
          />
          {!currentQuestion.poll && (
            <FormControlLabel
              control={
                <Switch checked={currentQuestion.points} onChange={e => handleChange("points", e.target.checked)} />
              }
              label={t("flashquizz.slide.question.points")}
              labelPlacement="start"
            />
          )}
        </FormGroup>
      </Box>
      <Box>
        <TextField
          color="primary"
          variant="outlined"
          label={t("flashquizz.slide.question.label")}
          fullWidth
          value={localQuestionText}
          onChange={e => setLocalQuestionText(e.target.value)}
          onBlur={() => handleChange("questionText", localQuestionText)}
        />
      </Box>
      <Box sx={imageAndResponsesContainerStyle}>
        <Box>
          <Typography gutterBottom fontSize=".9rem" fontWeight="600" color="text.secondary">
            {t("flashquizz.slide.question.add.image")}
          </Typography>
          {!hasUploadFile ? (
            <ImagePicker
              onFileChange={handleFile}
              information={t("flashquizz.slide.question.media.information")}
              initialFile={
                currentQuestion?.mediaFile
                  ? process.env.NEXT_PUBLIC_API_SERVER + "/files/" + currentQuestion.mediaFile
                  : undefined
              }
              maxSize={Number(environment.maxSizeFile)}
              onDropRejected={handleError}
            />
          ) : (
            <Box height={10} width={10} display="flex" justifyContent="center" alignItems="center">
              <Loader />
            </Box>
          )}
        </Box>
        <Box flex="1">{questionType(currentQuestion.type)}</Box>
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
