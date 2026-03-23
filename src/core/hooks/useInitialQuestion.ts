import {
  CHOICES,
  COLOR_PALETTE,
  DEFAULT_POLL,
  DEFAULT_QUESTION_TEXT,
  DEFAULT_SCOREABLE,
  DEFAULT_TIME,
  DEFAULT_TITLE,
  MAX_WORDS,
  POLL,
  QUESTION_TEXT,
  SCOREABLE,
  TIME,
  TITLE,
  TYPE,
} from "@/core/consts/const";
import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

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

  const initialWordCloudQuestion = copyFormData(basicQuestion);
  initialWordCloudQuestion.set(SCOREABLE, "false");
  initialWordCloudQuestion.append(TYPE, QuestionType.WORD_CLOUD);
  initialWordCloudQuestion.append(COLOR_PALETTE, ColorPalette.PALETTE_1);
  initialWordCloudQuestion.append(MAX_WORDS, "1");
  initialWordCloudQuestion.append(
    CHOICES,
    JSON.stringify({
      choices: [],
    }),
  );

  const getInitialQuestionByType = (type: QuestionType = QuestionType.MULTIPLE): FormData => {
    switch (type) {
      case QuestionType.WORD_CLOUD:
        return copyFormData(initialWordCloudQuestion);
      case QuestionType.MULTIPLE:
      default:
        return copyFormData(initialMultipleQuestion);
    }
  };

  return {
    initialMultipleQuestion,
    initialWordCloudQuestion,
    getInitialQuestionByType,
  };
};
