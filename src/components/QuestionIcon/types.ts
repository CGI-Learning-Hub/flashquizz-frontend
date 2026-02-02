import { SvgIconProps } from "@mui/material";

import { QuestionType } from "@/core/enum/questionType";

export type QuestionIconProps = SvgIconProps & {
  questionType: QuestionType;
};
