import { Box } from "@cgi-learning-hub/ui";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import ToggleOffIcon from "@mui/icons-material/ToggleOff";

import { QUESTION_TYPE } from "@/core/enum/questionType";

import { BooleanChoice } from "../choices/BooleanChoice";
import { MultipleChoice } from "../choices/MultipleChoice";
import { UniqueChoice } from "../choices/UniqueChoice";
import { titleIconSx } from "./style";

export const icon = (questionType: QUESTION_TYPE) => {
  switch (questionType) {
    case QUESTION_TYPE.MULTIPLE:
      return <CheckBoxIcon sx={titleIconSx} />;
    case QUESTION_TYPE.UNIQUE:
      return <RadioButtonCheckedIcon sx={titleIconSx} />;
    case QUESTION_TYPE.BOOLEAN:
      return <ToggleOffIcon sx={titleIconSx} />;
    case QUESTION_TYPE.PRESENTATION:
      return <TextFieldsIcon sx={titleIconSx} />;
    default:
      return <TextFieldsIcon sx={titleIconSx} />;
  }
};

export const questionType = (questionType: QUESTION_TYPE) => {
  switch (questionType) {
    case QUESTION_TYPE.MULTIPLE:
      return <MultipleChoice />;
    case QUESTION_TYPE.UNIQUE:
      return <UniqueChoice />;
    case QUESTION_TYPE.BOOLEAN:
      return <BooleanChoice />;
    default:
      return <Box />;
  }
};
