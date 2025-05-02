import { IQuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { IQuestion } from "@/types/model/Question.model";

import { QuestionType } from "../enum/questionType";
import {
  defaultBooleanChoices,
  defaultMultipleChoices,
  defaultPresentationChoices,
  defaultUniqueChoices,
} from "./initialChoices";

export const initialMultipleQuestion = (currentQuestion: IQuestion | null): IQuestionInputs | null => {
  if (!currentQuestion) return null;
  if (currentQuestion.type === QuestionType.MULTIPLE) return { ...currentQuestion, file: null };

  return {
    ...currentQuestion,
    type: QuestionType.MULTIPLE,
    mediaFile: currentQuestion.type !== QuestionType.PRESENTATION ? currentQuestion.mediaFile : null,
    file: null,
    choices: currentQuestion.type === QuestionType.UNIQUE ? currentQuestion.choices : defaultMultipleChoices,
  };
};

export const initialUniqueQuestion = (currentQuestion: IQuestion | null): IQuestionInputs | null => {
  if (!currentQuestion) return null;
  if (currentQuestion.type === QuestionType.UNIQUE) return { ...currentQuestion, file: null };

  const newChoices = currentQuestion.choices.map((choice, index) => {
    if (index === 0) return { ...choice, isCorrect: true };
    return { ...choice, isCorrect: false };
  });

  return {
    ...currentQuestion,
    type: QuestionType.UNIQUE,
    mediaFile: currentQuestion.type !== QuestionType.PRESENTATION ? currentQuestion.mediaFile : null,
    file: null,
    choices: currentQuestion.type === QuestionType.MULTIPLE ? newChoices : defaultUniqueChoices,
  };
};

export const initialBooleanQuestion = (currentQuestion: IQuestion | null): IQuestionInputs | null => {
  if (!currentQuestion) return null;
  if (currentQuestion.type === QuestionType.BOOLEAN) return { ...currentQuestion, file: null };

  return {
    ...currentQuestion,
    type: QuestionType.BOOLEAN,
    mediaFile: currentQuestion.type !== QuestionType.PRESENTATION ? currentQuestion.mediaFile : null,
    file: null,
    choices: defaultBooleanChoices,
  };
};

export const initialPresentationQuestion = (currentQuestion: IQuestion | null): IQuestionInputs | null => {
  if (!currentQuestion) return null;
  if (currentQuestion.type === QuestionType.PRESENTATION) return { ...currentQuestion, file: null };

  return {
    ...currentQuestion,
    type: QuestionType.PRESENTATION,
    mediaFile: null,
    file: null,
    choices: defaultPresentationChoices,
  };
};
