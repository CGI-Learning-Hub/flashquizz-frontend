import {
  CHOICES,
  DEFAULT_POLL,
  DEFAULT_QUESTION_TEXT,
  DEFAULT_SCOREABLE,
  DEFAULT_TIME,
  DEFAULT_TITLE,
  POLL,
  QUESTION_TEXT,
  SCOREABLE,
  TIME,
  TITLE,
  TYPE,
} from "@/shared/consts";
import { QuestionType } from "@/shared/enums/questionType";
import { IChoice } from "@/shared/types/model/IChoice.model";

const copyFormData = (formData: FormData) => {
  const newFormData = new FormData();
  formData.forEach((value, key) => {
    newFormData.append(key, value);
  });
  return newFormData;
};

export const useInitialQuestion = (defaultMultipleChoices: IChoice[]) => {
  const basicQuestion = new FormData();
  basicQuestion.append(TITLE, DEFAULT_TITLE);
  basicQuestion.append(TIME, DEFAULT_TIME.toString());
  basicQuestion.append(POLL, DEFAULT_POLL.toString());
  basicQuestion.append(SCOREABLE, DEFAULT_SCOREABLE.toString());
  basicQuestion.append(QUESTION_TEXT, DEFAULT_QUESTION_TEXT);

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
