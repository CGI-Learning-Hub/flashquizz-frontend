import { MEDIA_TYPE } from "@/core/enum/mediaType";
import { Question } from "@/types/model/Question.model";

import { QuestionResponse } from "./types";

export const transformQuestion = (question: QuestionResponse): Question => {
  const mediaType = question.mediaType?.split("/")[0];

  const typedMediaType = Object.values(MEDIA_TYPE).includes(mediaType as MEDIA_TYPE) ? (mediaType as MEDIA_TYPE) : null;
  return {
    id: question.id,
    type: question.type,
    orderNum: question.orderNum,
    title: question.title,
    time: question.time,
    poll: question.poll,
    scoreable: question.scoreable,
    questionText: question.questionText,
    mediaFile: question.mediaFile,
    mediaType: typedMediaType,
    completeMediaType: question.mediaType,
    choices: question.choices.sort((a, b) => a.id - b.id), // trie car le back change l'ordre des choix
  };
};

export const transformQuestions = (questions: QuestionResponse[]): Question[] => {
  return questions.map(transformQuestion);
};
