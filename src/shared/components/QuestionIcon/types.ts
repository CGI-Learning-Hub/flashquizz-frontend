import { SvgIconProps } from "@cgi-learning-hub/ui";

import { QuestionType } from "@/shared/enums/questionType";

export type QuestionIconProps = SvgIconProps & {
  questionType: QuestionType;
};
