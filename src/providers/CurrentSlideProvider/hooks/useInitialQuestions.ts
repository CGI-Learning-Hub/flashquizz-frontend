import { QuestionType } from "@/core/enum/questionType";
import { useDefaultChoices } from "@/core/hooks/useDefaultChoices";
import { Question } from "@/types/model/Question.model";

import { QuestionInputs } from "../types";

export const useInitialQuestions = () => {
  const { defaultMultipleChoices, defaultUniqueChoices, defaultBooleanChoices, defaultPresentationChoices } =
    useDefaultChoices();

  const initialMultipleQuestion = (currentQuestion: Question | null): QuestionInputs | null => {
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

  const initialUniqueQuestion = (currentQuestion: Question | null): QuestionInputs | null => {
    if (!currentQuestion) return null;
    if (currentQuestion.type === QuestionType.UNIQUE) return { ...currentQuestion, file: null };

    const currentChoicesWithOnlyOneFirstCorrect = currentQuestion.choices.map((choice, index) => {
      if (index === 0) return { ...choice, isCorrect: true };
      return { ...choice, isCorrect: false };
    });

    return {
      ...currentQuestion,
      type: QuestionType.UNIQUE,
      mediaFile: currentQuestion.type !== QuestionType.PRESENTATION ? currentQuestion.mediaFile : null,
      file: null,
      choices:
        currentQuestion.type === QuestionType.MULTIPLE ? currentChoicesWithOnlyOneFirstCorrect : defaultUniqueChoices,
    };
  };

  const initialBooleanQuestion = (currentQuestion: Question | null): QuestionInputs | null => {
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

  const initialPresentationQuestion = (currentQuestion: Question | null): QuestionInputs | null => {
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

  return {
    initialMultipleQuestion,
    initialUniqueQuestion,
    initialBooleanQuestion,
    initialPresentationQuestion,
  };
};
