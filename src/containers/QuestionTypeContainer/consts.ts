import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";

import { QuestionType } from "@/core/enum/questionType";

import { QuestionTypeValues } from "./types";

export const questionTypeValues: QuestionTypeValues = {
  [QuestionType.MULTIPLE]: {
    i18nKey: "flashquizz.question.type.multiple",
    icon: CheckBoxIcon,
  },
  [QuestionType.UNIQUE]: {
    i18nKey: "flashquizz.question.type.unique",
    icon: RadioButtonCheckedIcon,
  },
  [QuestionType.BOOLEAN]: {
    i18nKey: "flashquizz.question.type.boolean",
    icon: ToggleOffIcon,
  },
  [QuestionType.PRESENTATION]: {
    i18nKey: "flashquizz.question.type.presentation",
    icon: TextFieldsIcon,
  },
};

export const questionTypeButtonsOrder = [
  QuestionType.MULTIPLE,
  QuestionType.UNIQUE,
  QuestionType.BOOLEAN,
  QuestionType.PRESENTATION,
];
