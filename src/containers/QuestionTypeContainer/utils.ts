import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

const hasQuestionOrMediaFile = (question: Question): boolean => {
  return !!question.questionText || !!question.mediaFile;
};

const wasTypeQuestionMutipleOrUnique = (question: Question): boolean => {
  return question.type === QUESTION_TYPE.MULTIPLE || question.type === QUESTION_TYPE.UNIQUE;
};

const isNewTypeQuestion = (newType: QUESTION_TYPE): boolean => {
  return newType === QUESTION_TYPE.BOOLEAN || newType === QUESTION_TYPE.MULTIPLE || newType === QUESTION_TYPE.UNIQUE;
};

export const areFieldsFilled = (question: Question, newType: QUESTION_TYPE) => {
  return (
    (question.type !== newType &&
      //newType = PRESENTATION et ((l'ancienne question a un libelle de question ou une image)
      newType === QUESTION_TYPE.PRESENTATION &&
      hasQuestionOrMediaFile(question)) ||
    //newType est de type Questions et l'ancien type était presentation et media ou le text n'est pas vide
    (isNewTypeQuestion(newType) && question.type === QUESTION_TYPE.PRESENTATION && hasQuestionOrMediaFile(question)) ||
    //newType = BOOLEAN et l'ancien type était Multi ou Unique
    (newType === QUESTION_TYPE.BOOLEAN && wasTypeQuestionMutipleOrUnique(question))
  );
};
