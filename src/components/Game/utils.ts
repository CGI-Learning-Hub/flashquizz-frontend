import { QuestionType } from "@/core/enum/questionType";

export const getChoiceLetter = (questionType: QuestionType, index: number): string => {
  const isMultipleOrUnique = questionType === QuestionType.MULTIPLE || questionType === QuestionType.UNIQUE;
  return isMultipleOrUnique ? String.fromCharCode(65 + index) : "";
};
