import { IQuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { IChoice } from "@/types/model/IChoice.model";
import { IQuestion } from "@/types/model/IQuestion.model";

import { ColorPalette } from "../enum/colorPalette";
import { QuestionType } from "../enum/questionType";

export const initialMultipleQuestion = (
  currentQuestion: IQuestion | null,
  defaultMultipleChoices: IChoice[],
): IQuestionInputs | null => {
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

export const initialUniqueQuestion = (
  currentQuestion: IQuestion | null,
  defaultUniqueChoices: IChoice[],
): IQuestionInputs | null => {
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

export const initialBooleanQuestion = (
  currentQuestion: IQuestion | null,
  defaultBooleanChoices: IChoice[],
): IQuestionInputs | null => {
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

export const initialPresentationQuestion = (
  currentQuestion: IQuestion | null,
  defaultPresentationChoices: IChoice[],
): IQuestionInputs | null => {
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

export const initialWordCloudQuestion = (question: IQuestion): IQuestionInputs => {
  return {
    ...question,
    file: null,
    colorPalette: question.colorPalette ?? Object.values(ColorPalette)[0],
    maxWords: question.maxWords ?? 1,
    choices: [],
    scoreable: false,
    poll: false,
  };
};
