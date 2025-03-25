import { TFunction } from "i18next";

import {
  DEFAULT_FALSE,
  DEFAULT_TIME,
  DEFAULT_TRUE,
  FIELD_CHOICES,
  FIELD_DELETE_MEDIA_FILE,
  FIELD_MEDIA_FILE,
  FIELD_ORDER_NUM,
  FIELD_POINTS,
  FIELD_POLL,
  FIELD_QUESTION_TEXT,
  FIELD_QUESTION_TYPE,
  FIELD_TIME,
  FIELD_TITLE,
} from "@/core/const";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export const CreateInitialQuestionFormData = (
  orderNum: number,
  currentQuestionType: QUESTION_TYPE,
  t: TFunction,
): FormData => {
  const form = new FormData();
  form.append(FIELD_TITLE, "");
  form.append(FIELD_QUESTION_TYPE, currentQuestionType);
  form.append(FIELD_ORDER_NUM, orderNum.toString());
  form.append(FIELD_TIME, DEFAULT_TIME);
  form.append(FIELD_POLL, DEFAULT_FALSE);
  form.append(FIELD_POINTS, DEFAULT_TRUE);
  form.append(FIELD_QUESTION_TEXT, "");
  if (currentQuestionType === QUESTION_TYPE.BOOLEAN) {
    form.append(
      FIELD_CHOICES,
      JSON.stringify({
        choices: [
          { title: t("flashquizz.slide.choice.true"), isCorrect: true },
          { title: t("flashquizz.slide.choice.false"), isCorrect: false },
        ],
      }),
    );
  }
  if (currentQuestionType === QUESTION_TYPE.MULTIPLE || currentQuestionType === QUESTION_TYPE.UNIQUE) {
    form.append(
      FIELD_CHOICES,
      JSON.stringify({
        choices: [
          {
            title: `${t("flashquizz.slide.choice.default")} 1`,
            isCorrect: currentQuestionType === QUESTION_TYPE.UNIQUE,
          },
          { title: `${t("flashquizz.slide.choice.default")} 2`, isCorrect: false },
        ],
      }),
    );
  }
  return form;
};

export const CreateQuestionFormData = (question: Question, questionFile: File | null): FormData => {
  const formData = new FormData();
  formData.append(FIELD_TITLE, question.title);
  formData.append(FIELD_QUESTION_TYPE, question.type);
  formData.append(FIELD_ORDER_NUM, question.orderNum.toString());
  formData.append(FIELD_TIME, question.time.toString());
  formData.append(FIELD_POLL, question.poll.toString());
  formData.append(FIELD_POINTS, question.points.toString());
  formData.append(FIELD_QUESTION_TEXT, question.questionText);
  if (!questionFile && !question.mediaFile) {
    formData.append(FIELD_DELETE_MEDIA_FILE, DEFAULT_TRUE);
  } else if (questionFile) {
    formData.append(FIELD_MEDIA_FILE, questionFile);
  }

  formData.append(
    FIELD_CHOICES,
    JSON.stringify({
      choices: question.choices.map(({ title, isCorrect }) => ({
        title,
        isCorrect,
      })),
    }),
  );
  return formData;
};
