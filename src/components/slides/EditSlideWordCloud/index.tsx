import {
  Box,
  Button,
  FormControl,
  ImagePicker,
  InputLabel,
  Loader,
  MenuItem,
  Paper,
  Radio,
  Select,
  TextField,
  Typography,
} from "@cgi-learning-hub/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import { ChangeEvent, FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { QuestionIcon } from "@/components/QuestionIcon";
import { AllModalContainer } from "@/containers/AllModalContainer";
import { MAX_LENGTH_QUESTION, timeOptions } from "@/core/consts/const";
import { COLOR_PALETTE_VALUES, ColorPalette } from "@/core/enum/colorPalette";
import { useDefaultChoices } from "@/core/hooks/useDefaultChoices";
import { fileUrl, isInitialQuestion } from "@/core/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";

import {
  colorPaletteContainerStyle,
  colorPaletteOptionStyle,
  colorSwatchContainerStyle,
  colorSwatchStyle,
  formControlSx,
  imageAndOptionsContainerStyle,
  optionsContainerStyle,
  paperStyle,
} from "./style";
import { IEditSlideWordCloudProps } from "./types";
import { MAX_WORDS_OPTIONS } from "./utils";

export const EditSlideWordCloud: FC<IEditSlideWordCloudProps> = ({ question }) => {
  const { t } = useTranslation();

  const {
    hasUploadFile,
    currentQuestionInputs,
    handleFileChange,
    handleQuestionTextChange,
    handleTitleBlur,
    handleTitleChange,
    handleTimeChange,
    handleQuestionTextBlur,
    handleDeleteCurrentQuestion,
    handleColorPaletteChange,
    handleMaxWordsChange,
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
    if (fileRejections.length > 0)
      toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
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

  const handlePaletteSelect = (palette: ColorPalette) => {
    handleColorPaletteChange(palette);
  };

  useEffect(() => {
    setLocalTitle(question.title);
    setLocalQuestionText(question.questionText);
  }, [question.id, question.type]);

  return (
    <Paper elevation={4} sx={paperStyle}>
      {/* Titre avec icône */}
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

      {/* Limite de temps */}
      <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
        <FormControl sx={formControlSx}>
          <InputLabel id="time-select-label">{t("flashquizz.slide.question.timer.label")}</InputLabel>
          <Select
            labelId="time-select-label"
            id="time-select"
            label={t("flashquizz.slide.question.timer.label")}
            value={question.time}
            onChange={handleTimeChange}>
            {timeOptions.map(time => (
              <MenuItem key={time.value} value={time.value}>
                {t(time.i18nKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH_QUESTION } }}
        />
      </Box>

      <Box sx={imageAndOptionsContainerStyle}>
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
            />
          ) : (
            <Box height={10} width={10} display="flex" justifyContent="center" alignItems="center">
              <Loader />
            </Box>
          )}
        </Box>

        {/* Options container */}
        <Box sx={optionsContainerStyle}>
          {/* Coloris des mots */}
          <Box>
            <Typography gutterBottom fontSize=".9rem" fontWeight="600" color="text.secondary">
              {t("flashquizz.slide.wordcloud.colors.label")}
            </Typography>
            <Box sx={colorPaletteContainerStyle}>
              {Object.values(ColorPalette).map(palette => (
                <Box
                  key={palette}
                  sx={colorPaletteOptionStyle}
                  onClick={() => {
                    handlePaletteSelect(palette);
                  }}>
                  <Radio
                    checked={currentQuestionInputs?.colorPalette === palette}
                    onChange={() => {
                      handlePaletteSelect(palette);
                    }}
                    size="small"
                  />
                  <Box sx={colorSwatchContainerStyle}>
                    {COLOR_PALETTE_VALUES[palette].map((color, index) => (
                      <Box
                        key={index}
                        sx={{
                          ...colorSwatchStyle,
                          backgroundColor: color,
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
          <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
            <Typography fontSize=".9rem" fontWeight="600" color="text.secondary">
              {t("flashquizz.slide.wordcloud.maxwords.label")}
            </Typography>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                id="max-words-select"
                value={currentQuestionInputs?.maxWords ?? 1}
                onChange={e => {
                  handleMaxWordsChange(e.target.value);
                }}>
                {MAX_WORDS_OPTIONS.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.value === -1 ? t(option.label) : option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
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
