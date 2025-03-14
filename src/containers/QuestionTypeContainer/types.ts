import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";
import { ElementType } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";

export interface QuestionTypeButtonConfig {
  i18nKey: string;
  icon: ElementType;
  type: QUESTION_TYPE;
  zone: number;
}

export const questionTypeButtons: QuestionTypeButtonConfig[] = [
  { i18nKey: "flashquizz.question.type.multiple", icon: CheckBoxIcon, type: QUESTION_TYPE.MULTIPLE, zone: 1 },
  { i18nKey: "flashquizz.question.type.unique", icon: RadioButtonCheckedIcon, type: QUESTION_TYPE.UNIQUE, zone: 1 },
  { i18nKey: "flashquizz.question.type.boolean", icon: ToggleOffIcon, type: QUESTION_TYPE.BOOLEAN, zone: 1 },
  { i18nKey: "flashquizz.question.type.presentation", icon: TextFieldsIcon, type: QUESTION_TYPE.PRESENTATION, zone: 1 },
];
