import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";
import { FC } from "react";

import { QuestionType } from "@/core/enum/questionType";

import { QuestionIconProps } from "./types";

export const QuestionIcon: FC<QuestionIconProps> = (props: QuestionIconProps) => {
  const questionType = props.questionType;

  switch (questionType) {
    case QuestionType.MULTIPLE:
      return <CheckBoxIcon {...props} />;
    case QuestionType.UNIQUE:
      return <RadioButtonCheckedIcon {...props} />;
    case QuestionType.BOOLEAN:
      return <ToggleOffIcon {...props} />;
    case QuestionType.PRESENTATION:
      return <TextFieldsIcon {...props} />;
    default:
      return <TextFieldsIcon {...props} />;
  }
};
