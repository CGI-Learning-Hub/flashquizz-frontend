import { SvgIconProps } from "@mui/material";

import { QUESTION_TYPE } from "@/core/enum/questionType";

export type QuestionIconProps = Omit<SvgIconProps, "questionType"> & {
  questionType: QUESTION_TYPE;
};
