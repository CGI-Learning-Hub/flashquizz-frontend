import { SvgIconTypeMap } from "@cgi-learning-hub/ui";
import { OverridableComponent } from "@mui/material/OverridableComponent";

import { QuestionType } from "@/shared/enums/questionType";
import { IQuestion } from "@/shared/types/model/IQuestion.model";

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
