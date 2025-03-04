import { TFunction } from "i18next";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export const CreateInitialQuestionFormData = (
  orderNum: number,
  currentQuestionType: QUESTION_TYPE,
  t: TFunction,
): FormData => {
  const form = new FormData();
  form.append("title", "");
  form.append("type", currentQuestionType);
  form.append("orderNum", orderNum.toString());
  form.append("time", "30");
  form.append("poll", "false");
  form.append("points", "true");
  form.append("questionText", "");
  if (currentQuestionType === QUESTION_TYPE.BOOLEAN) {
    form.append(
      "choices",
      JSON.stringify({
        choices: [
          { title: t("flashquizz.slide.choice.true"), isCorrect: true },
          { title: t("flashquizz.slide.choice.false"), isCorrect: false },
        ],
      }),
    );
  }
  return form;
};

export const CreateQuestionFormData = (question: Question, questionFile: File | null): FormData => {
  const formData = new FormData();
  formData.append("title", question.title);
  formData.append("type", question.type);
  formData.append("orderNum", question.orderNum.toString());
  formData.append("time", question.time.toString());
  formData.append("poll", question.poll.toString());
  formData.append("points", question.points.toString());
  formData.append("questionText", question.questionText);
  if (questionFile) {
    formData.append("mediaFile", questionFile);
  } else {
    formData.append("deleteMediaFile", "true");
  }

  formData.append(
    "choices",
    JSON.stringify({
      choices: question.choices.map(({ title, isCorrect }) => ({
        title,
        isCorrect,
      })),
    }),
  );
  return formData;
};
