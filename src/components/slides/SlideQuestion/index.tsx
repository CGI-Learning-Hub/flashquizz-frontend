import {
  Box,
  FormControl,
  FormControlLabel,
  FormGroup,
  ImagePicker,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@cgi-learning-hub/ui";
import { Switch } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Slide } from "@/components/slides/Slide";

import { UniqueChoice } from "../choices/UniqueChoice";
import {
  TitleIconWrapper,
  formControlSx,
  imagePickerWrapperSx,
  questionParamWrapperSx,
  questionWrapperSx,
  titleWrapperSx,
} from "./style";
import { SlideQuestionProps, TimeOption } from "./types";
import { icon } from "./utils";
import { timeOptions } from "@/core/const";

export const SlideQuestion: FC<SlideQuestionProps> = ({ questionType }) => {
  const { t } = useTranslation();


  return (
    <Slide hasDeleteButton={true} handleDelete={() => console.log("delete")}>
      {/* Title */}
      <Box sx={titleWrapperSx}>
        <TitleIconWrapper>{icon(questionType)}</TitleIconWrapper>
        <TextField color="primary" variant="standard" label={t("flashquizz.title")} fullWidth />
      </Box>
      {/* Question param (Timer, Poll, Points) */}
      <Box sx={questionParamWrapperSx}>
        <FormControl sx={formControlSx}>
          <InputLabel id="time-select-label">{t("flashquizz.slide.question.timer.label")}</InputLabel>
          <Select labelId="time-select-label" id="time-select" label={t("flashquizz.slide.question.timer.label")}>
            {timeOptions.map((option: TimeOption) => (
              <MenuItem key={option.value} value={option.value}>
                {t(option.i18nKey)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormGroup row>
          <FormControlLabel
            control={<Switch defaultChecked />}
            label={t("flashquizz.slide.question.poll")}
            labelPlacement="start"
          />
          <FormControlLabel
            control={<Switch defaultChecked />}
            label={t("flashquizz.slide.question.points")}
            labelPlacement="start"
          />
        </FormGroup>
      </Box>
      {/* Question */}
      <Box sx={questionWrapperSx}>
        <TextField color="primary" variant="outlined" label={t("flashquizz.slide.question.label")} fullWidth />
      </Box>
      {/* Image Picker */}
      <Box sx={imagePickerWrapperSx}>
        {/* label */}
        <Typography gutterBottom fontSize=".9rem" fontWeight="600" color="text.secondary">
          {t("flashquizz.slide.question.add.image")}
        </Typography>
        <ImagePicker information={t("flashquizz.slide.question.media.information")} />
      </Box>
      {/* Choices */}
      <Box>
        <UniqueChoice />
      </Box>
    </Slide>
  );
};
