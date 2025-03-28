import { TFunction } from "i18next";
import { useState } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Choice } from "@/types/model/Choice.model";
import { Question } from "@/types/model/Question.model";

import { createBooleanChoices, createChoice } from "./utils";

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
    if (!currentQuestion) return;

    setCurrentQuestionType(newType);

    if (currentQuestion.type === QUESTION_TYPE.PRESENTATION) setCurrentQuestionFile(null);
    switch (newType) {
      case QUESTION_TYPE.MULTIPLE: {
        const updatedQuestionMultiple = {
          ...currentQuestion,
          type: newType,
          ...((currentQuestion.type === QUESTION_TYPE.BOOLEAN ||
            currentQuestion.type === QUESTION_TYPE.PRESENTATION) && {
            choices: [
              createChoice(currentQuestion, false, `${t("flashquizz.slide.choice.default")} 1`),
              createChoice(currentQuestion, false, `${t("flashquizz.slide.choice.default")} 2`),
            ],
          }),
          ...(currentQuestion.type === QUESTION_TYPE.PRESENTATION && {
            questionText: "",
            mediaFile: null,
            mediaType: null,
          }),
        };
        setCurrentQuestion(updatedQuestionMultiple);
        break;
      }

      case QUESTION_TYPE.BOOLEAN: {
        const updatedQuestionBoolean = {
          ...currentQuestion,
          type: newType,
          choices: createBooleanChoices(currentQuestion, t),
          ...(currentQuestion.type === QUESTION_TYPE.PRESENTATION && {
            questionText: "",
            mediaFile: null,
            mediaType: null,
          }),
        };

        setCurrentQuestion(updatedQuestionBoolean);
        break;
      }

      case QUESTION_TYPE.PRESENTATION: {
        setCurrentQuestionFile(null);
        const updatedQuestionPresentation = {
          ...currentQuestion,
          type: newType,
          choices: [],
          questionText: "",
          mediaFile: null,
          mediaType: null,
        };
        setCurrentQuestion(updatedQuestionPresentation);
        break;
      }

      case QUESTION_TYPE.UNIQUE: {
        const updatedQuestionUnique = {
          ...currentQuestion,
          type: newType,
          ...(currentQuestion.type === QUESTION_TYPE.BOOLEAN || currentQuestion.type === QUESTION_TYPE.PRESENTATION
            ? {
                choices: [
                  createChoice(currentQuestion, true, `${t("flashquizz.slide.choice.default")} 1`),
                  createChoice(currentQuestion, false, `${t("flashquizz.slide.choice.default")} 2`),
                ],
              }
            : {
                choices: chooseUniqueCorrectChoice(currentQuestion?.choices ?? []),
              }),
          ...(currentQuestion.type === QUESTION_TYPE.PRESENTATION && {
            questionText: "",
            mediaFile: null,
            mediaType: null,
          }),
        };
        setCurrentQuestion(updatedQuestionUnique);
        break;
      }

      default:
        break;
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

  const chooseUniqueCorrectChoice = (choices: Choice[]) => {
    const firstCorrectIndex = choices.findIndex(choice => choice.isCorrect);

    const correctIndex = firstCorrectIndex !== -1 ? firstCorrectIndex : 0;

    return choices.map((choice, index) => ({
      id: choice.id,
      questionId: choice.questionId,
      title: choice.title,
      isCorrect: index === correctIndex,
    }));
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
