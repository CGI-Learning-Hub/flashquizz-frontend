import { SvgIconProps } from "@cgi-learning-hub/ui";

import { QuestionType } from "@/core/enum/questionType";

export type QuestionIconProps = SvgIconProps & {
  questionType: QuestionType;
};
