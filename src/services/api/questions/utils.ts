import { MediaType } from "@/core/enum/mediaType";
import { IQuestion } from "@/types/model/IQuestion.model";

import { QuestionResponse } from "./types";

export const transformQuestion = (question: QuestionResponse): IQuestion => {
  const mediaType = question.mediaType?.split("/")[0];

  const typedMediaType = Object.values(MediaType).includes(mediaType as MediaType) ? (mediaType as MediaType) : null;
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
    colorPalette: question.colorPalette,
    maxWords: question.maxWords,
  };
};

export const transformQuestions = (questions: QuestionResponse[]): IQuestion[] => {
  return questions.map(transformQuestion);
};
