import {
  Box,
  FormControl,
  FormControlLabel,
  FormGroup,
  ImagePicker,
  InputLabel,
  Loader,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@cgi-learning-hub/ui";
import { Switch, useMediaQuery } from "@mui/material";
import { FC, useEffect, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { QuestionIcon } from "@/components/QuestionIcon";
import { EditSlide } from "@/components/slides/EditSlide";
import { timeOptions } from "@/core/const";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { Question } from "@/types/model/Question.model";

import { formControlSx, questionWrapperSx, titleWrapperSx } from "./style";
import { TimeOption } from "./types";
import { questionType } from "./utils";

export const EditSlideQuestion: FC = () => {
  const { t } = useTranslation();

  const { currentQuestion, setCurrentQuestion, setCurrentQuestionFile, hasUploadFile, setHasUploadFile } =
    useCurrentSlideProvider();
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();
  const isSmallestScreen = useMediaQuery("(max-width: 950px)");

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

  return (
    <EditSlide hasDeleteButton={true}>
      {/* Title */}
      <Box sx={titleWrapperSx}>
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
      {/* Question param (Timer, Poll, Points) */}
      <Box sx={questionWrapperSx}>
        <FormControl sx={formControlSx}>
          <InputLabel id="time-select-label">{t("flashquizz.slide.question.timer.label")}</InputLabel>
          <Select
            labelId="time-select-label"
            id="time-select"
            label={t("flashquizz.slide.question.timer.label")}
            value={currentQuestion.time}
            onChange={e => handleChange("time", Number(e.target.value))}>
            {timeOptions.map((option: TimeOption) => (
              <MenuItem key={option.value} value={option.value}>
                {t(option.i18nKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormGroup
          row
          sx={{
            display: "flex",
            marginTop: "1rem",
            flexDirection: isSmallestScreen ? "column" : "row",
            alignItems: isSmallestScreen ? "flex-start" : "center",
          }}>
          <FormControlLabel
            control={<Switch checked={currentQuestion.poll} onChange={e => handleChange("poll", e.target.checked)} />}
            label={t("flashquizz.slide.question.poll")}
            labelPlacement="start"
            sx={{ ...(isSmallestScreen && { marginLeft: "0", flexWrap: "wrap" }) }}
          />
          {!currentQuestion.poll && (
            <FormControlLabel
              control={
                <Switch checked={currentQuestion.points} onChange={e => handleChange("points", e.target.checked)} />
              }
              label={t("flashquizz.slide.question.points")}
              labelPlacement="start"
              sx={{ ...(isSmallestScreen && { marginLeft: "0", flexWrap: "wrap" }) }}
            />
          )}
        </FormGroup>
      </Box>
      <Box display="flex" flexDirection="column">
        <Box sx={questionWrapperSx}>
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
        <Box display="flex" gap="2rem" flexGrow={1} flexDirection={isSmallestScreen ? "column" : "row"}>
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
              <Box height="160px" width="160px" display="flex" justifyContent="center" alignItems="center">
                <Loader />
              </Box>
            )}
          </Box>
          <Box flex="1">{questionType(currentQuestion.type)}</Box>
        </Box>
      </Box>
    </EditSlide>
  );
};
