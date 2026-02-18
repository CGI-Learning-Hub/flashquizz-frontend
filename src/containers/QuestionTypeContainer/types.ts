import { SvgIconTypeMap } from "@cgi-learning-hub/ui";
import { OverridableComponent } from "@mui/material/OverridableComponent";

import { QuestionType } from "@/core/enum/questionType";
import { IQuestion } from "@/types/model/IQuestion.model";

export type QuestionTypeContainerProps = {
  question: IQuestion;
};

export type QuestionTypeValue = {
  i18nKey: string;
  icon: OverridableComponent<SvgIconTypeMap<object>> & {
    muiName: string;
  };
};
export type QuestionTypeValues = Record<QuestionType, QuestionTypeValue>;
