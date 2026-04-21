import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CloudIcon from "@mui/icons-material/Cloud";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";
import { FC } from "react";

import { QuestionType } from "@/core/enum/questionType";

import { QuestionIconProps } from "./types";

export const QuestionIcon: FC<QuestionIconProps> = ({ questionType, ...otherProps }: QuestionIconProps) => {
  switch (questionType) {
    case QuestionType.MULTIPLE:
      return <CheckBoxIcon {...otherProps} />;
    case QuestionType.UNIQUE:
      return <RadioButtonCheckedIcon {...otherProps} />;
    case QuestionType.BOOLEAN:
      return <ToggleOffIcon {...otherProps} />;
    case QuestionType.PRESENTATION:
      return <TextFieldsIcon {...otherProps} />;
    case QuestionType.WORD_CLOUD:
      return <CloudIcon {...otherProps} />;
    default:
      return <TextFieldsIcon {...otherProps} />;
  }
};
