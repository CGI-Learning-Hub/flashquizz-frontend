import { IQuestionInputs } from "@/features/quiz/providers/CurrentSlideProvider/types";
import { QuestionType } from "@/shared/enums/questionType";
import { IChoice } from "@/shared/types/model/IChoice.model";
import { IQuestion } from "@/shared/types/model/IQuestion.model";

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
