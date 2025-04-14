import { CHOICES, DEFAULT_TIME, POLL, QUESTION_TEXT, SCOREABLE, TIME, TITLE, TYPE } from "@/core/const";
import { QuestionType } from "@/core/enum/questionType";

import { useDefaultChoices } from "./useDefaultChoices";

const copyFormData = (formData: FormData) => {
  const newFormData = new FormData();
  formData.forEach((value, key) => {
    newFormData.append(key, value);
  });
  return newFormData;
};

export const useInitialQuestion = () => {
  const { defaultMultipleChoices } = useDefaultChoices();

  const basicQuestion = new FormData();
  basicQuestion.append(TITLE, "");
  basicQuestion.append(TIME, DEFAULT_TIME);
  basicQuestion.append(POLL, false.toString());
  basicQuestion.append(SCOREABLE, true.toString());
  basicQuestion.append(QUESTION_TEXT, "");

  const initialMultipleQuestion = copyFormData(basicQuestion);
  initialMultipleQuestion.append(TYPE, QuestionType.MULTIPLE);
  initialMultipleQuestion.append(
    CHOICES,
    JSON.stringify({
      choices: defaultMultipleChoices,
    }),
  );

  return {
    initialMultipleQuestion,
  };
};
