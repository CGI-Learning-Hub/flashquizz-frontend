import { SvgIconTypeMap } from "@mui/material";
import { OverridableComponent } from "@mui/material/OverridableComponent";

import { QuestionType } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export type QuestionTypeContainerProps = {
  question: Question;
};

export type QuestionTypeValue = {
  i18nKey: string;
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">> & {
    muiName: string;
  };
};
export type QuestionTypeValues = Record<QuestionType, QuestionTypeValue>;
