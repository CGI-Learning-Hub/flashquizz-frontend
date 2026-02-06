import { Theme } from "@cgi-learning-hub/ui";

import { BAR_COLORS } from "@/core/consts/const";
import { QuestionType } from "@/core/enum/questionType";

export const getChoiceColor = (questionType: QuestionType, index: number, theme: Theme): string => {
  if (questionType === QuestionType.BOOLEAN) {
    return index === 0 ? theme.palette.success.main : theme.palette.error.main;
  }
  return BAR_COLORS[index] ?? BAR_COLORS[0];
};

export const getChoiceLetter = (index: number): string => String.fromCharCode(65 + index);
