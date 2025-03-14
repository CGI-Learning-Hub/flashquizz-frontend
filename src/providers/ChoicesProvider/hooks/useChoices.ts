import { TFunction } from "i18next";
import { useState } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export const useChoices = (
  currentQuestion: Question | null,
  setCurrentQuestion: (question: Question) => void,
  setCurrentQuestionType: (type: QUESTION_TYPE) => void,
  setCurrentQuestionFile: (file: File | null) => void,
  t: TFunction,
) => {
  const [newChoiceTitle, setNewChoiceTitle] = useState("");

  const handleAddChoice = (): Question["choices"][number] | undefined => {
    const trimmedTitle = newChoiceTitle.trim();
    if (trimmedTitle && currentQuestion) {
      const newChoice = {
        id: Date.now(),
        title: trimmedTitle,
        questionId: currentQuestion.id,
        isCorrect: false,
      };
      const updatedChoices = [...currentQuestion.choices, newChoice];
      setCurrentQuestion({
        ...currentQuestion,
        choices: updatedChoices,
      });
      setNewChoiceTitle("");
      return newChoice;
    }
  };
  const handleAddUniqueChoice = () => {
    const trimmedTitle = newChoiceTitle.trim();
    if (trimmedTitle && currentQuestion) {
      const newChoice = {
        id: Date.now(),
        title: trimmedTitle,
        questionId: currentQuestion.id,
        isCorrect: true,
      };
      const updatedChoices = [...currentQuestion.choices.map(choice => ({ ...choice, isCorrect: false })), newChoice];
      setCurrentQuestion({
        ...currentQuestion,
        choices: updatedChoices,
      });
      setNewChoiceTitle("");
    }
  };

  const handleChoiceTitleChange = (id: number, title: string) => {
    if (!currentQuestion) return;
    const updatedChoices = currentQuestion.choices.map(choice => (choice.id === id ? { ...choice, title } : choice));
    setCurrentQuestion({
      ...currentQuestion,
      choices: updatedChoices,
    });
  };

  const handleDeleteChoice = (id: number) => {
    if (!currentQuestion) return;
    const updatedChoices = currentQuestion.choices.filter(choice => choice.id !== id);
    setCurrentQuestion({
      ...currentQuestion,
      choices: updatedChoices,
    });
  };

  const handleChangeQuestionType = (newType: QUESTION_TYPE) => {
    setCurrentQuestionType(newType);
    setCurrentQuestionFile(null);

    if (currentQuestion) {
      const updatedQuestion = {
        ...currentQuestion,
        type: newType,
        mediaFile: "",
        choices:
          newType === QUESTION_TYPE.BOOLEAN
            ? [
                {
                  title: t("flashquizz.slide.choice.true"),
                  isCorrect: true,
                  id: Date.now(),
                  questionId: currentQuestion.id,
                },
                {
                  title: t("flashquizz.slide.choice.false"),
                  isCorrect: false,
                  id: Date.now() + 1,
                  questionId: currentQuestion.id,
                },
              ]
            : newType === QUESTION_TYPE.MULTIPLE || newType === QUESTION_TYPE.UNIQUE
              ? [
                  {
                    title: t("flashquizz.slide.choice.default"),
                    isCorrect: newType === QUESTION_TYPE.UNIQUE,
                    id: Date.now(),
                    questionId: currentQuestion.id,
                  },
                ]
              : [],
        ...(newType === QUESTION_TYPE.PRESENTATION && {
          questionText: "",
          mediaLink: "",
          mediaType: "",
        }),
      };

      setCurrentQuestion(updatedQuestion);
    }
  };

  const setUniqueCorrectAnswer = (id: number) => {
    if (!currentQuestion) return;
    const updatedChoices = currentQuestion.choices.map(choice => ({
      ...choice,
      isCorrect: choice.id === id,
    }));
    setCurrentQuestion({
      ...currentQuestion,
      choices: updatedChoices,
    });
  };

  const setMultipleCorrectAnswer = (id: number) => {
    if (!currentQuestion) return;
    const updatedChoices = currentQuestion.choices.map(choice => ({
      ...choice,
      isCorrect: choice.id === id ? !choice.isCorrect : choice.isCorrect,
    }));
    setCurrentQuestion({
      ...currentQuestion,
      choices: updatedChoices,
    });
  };

  return {
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddChoice,
    handleAddUniqueChoice,
    handleChoiceTitleChange,
    handleDeleteChoice,
    handleChangeQuestionType,
    setUniqueCorrectAnswer,
    setMultipleCorrectAnswer,
  };
};
