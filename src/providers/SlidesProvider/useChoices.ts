import { useState } from "react";

import { Choice } from "@/types/model/Choice.model";

export const useChoices = () => {
  const [choices, setChoices] = useState<Choice[]>([]);
  const [newChoiceTitle, setNewChoiceTitle] = useState("");

  const handleAddChoice = () => {
    const trimmedTitle = newChoiceTitle.trim();
    if (trimmedTitle) {
      setChoices(prevChoices => [
        ...prevChoices,
        { id: Date.now(), title: trimmedTitle, questionId: 1, isCorrect: false }, //TODO Adapt when question selection
      ]);
      setNewChoiceTitle("");
    }
  };

  const handleChoiceTitleChange = (id: number, title: string) => {
    setChoices(prevChoices => prevChoices.map(choice => (choice.id === id ? { ...choice, title } : choice)));
  };

  const handleChoiceDelete = (id: number) => {
    setChoices(prevChoices => prevChoices.filter(choice => choice.id !== id));
  };

  return {
    choices,
    setChoices,
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddChoice,
    handleChoiceTitleChange,
    handleChoiceDelete,
  };
};
