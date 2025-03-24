import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Choice } from "@/types/model/Choice.model";
import { Question } from "@/types/model/Question.model";

const hasDifferentTitle = (choices: Choice[], defaultTitle: string): boolean => {
  return choices.some(choice => choice.title !== defaultTitle);
};

const hasQuestionOrmediaFile = (question: Question): boolean => {
  return !!question.questionText || !!question.mediaFile;
};

export const areFieldsFilled = (question: Question, newType: QUESTION_TYPE, defaultTitle: string) => {
  return (
    question.type !== newType &&
    ((newType === QUESTION_TYPE.PRESENTATION &&
      (hasQuestionOrmediaFile ||
        (question.type !== QUESTION_TYPE.BOOLEAN && hasDifferentTitle(question.choices, defaultTitle)))) ||
      ((newType === QUESTION_TYPE.BOOLEAN || newType === QUESTION_TYPE.MULTIPLE || newType === QUESTION_TYPE.UNIQUE) &&
        question.type === QUESTION_TYPE.PRESENTATION &&
        hasQuestionOrmediaFile) ||
      (newType === QUESTION_TYPE.BOOLEAN &&
        (question.type === QUESTION_TYPE.MULTIPLE || question.type === QUESTION_TYPE.UNIQUE) &&
        hasDifferentTitle(question.choices, defaultTitle)))
  );
};
