import { useState } from "react";

import { Question } from "@/types/model/Question.model";

export const useChoices = (currentQuestion: Question | null, setCurrentQuestion: (question: Question) => void) => {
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
    setUniqueCorrectAnswer,
    setMultipleCorrectAnswer,
  };
};
