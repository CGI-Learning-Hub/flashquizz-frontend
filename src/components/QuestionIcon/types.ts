import { SvgIconProps } from "@mui/material";

import { QUESTION_TYPE } from "@/core/enum/questionType";

export type QuestionIconProps = {
  questionType: QUESTION_TYPE;
} & SvgIconProps;
