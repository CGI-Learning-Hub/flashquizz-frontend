import { SvgIconProps } from "@mui/material";

import { QuestionType } from "@/core/enum/questionType";

export type QuestionIconProps = Omit<SvgIconProps, "questionType"> & {
  questionType: QuestionType;
};
