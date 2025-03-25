import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";
import { FC } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";

import { QuestionIconProps } from "./types";

export const QuestionIcon: FC<QuestionIconProps> = (props: QuestionIconProps) => {
  const questionType = props.questionType;

  switch (questionType) {
    case QUESTION_TYPE.MULTIPLE:
      return <CheckBoxIcon {...props} />;
    case QUESTION_TYPE.UNIQUE:
      return <RadioButtonCheckedIcon {...props} />;
    case QUESTION_TYPE.BOOLEAN:
      return <ToggleOffIcon {...props} />;
    case QUESTION_TYPE.PRESENTATION:
      return <TextFieldsIcon {...props} />;
    default:
      return <TextFieldsIcon {...props} />;
  }
};
