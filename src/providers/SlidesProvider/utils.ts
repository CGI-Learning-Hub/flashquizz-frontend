import { QUESTION_TYPE } from "@/core/enum/questionType";

export const createInitialQuestionFormData = (orderNum: number): FormData => {
  const form = new FormData();
  form.append("title", "");
  form.append("type", QUESTION_TYPE.MULTIPLE);
  form.append("orderNum", orderNum.toString());
  form.append("time", "30");
  form.append("poll", "false");
  form.append("points", "true");
  form.append("questionText", "");
  return form;
};
