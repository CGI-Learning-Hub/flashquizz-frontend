import { FC, createContext, useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";

import { useSlidesProvider } from "@/providers/SlidesProvider";

import { useCurrentSlideProvider } from "../CurrentSlideProvider";
import { useChoices } from "./hooks/useChoices";
import { ChoiceProviderContextType, ChoiceProviderProps } from "./types";

const ChoiceProviderContext = createContext<ChoiceProviderContextType | null>(null);

export const useChoiceProvider = () => {
  const context = useContext(ChoiceProviderContext);

  if (!context) {
    throw new Error("useChoiceProvider must be used withtin a ChoiceProvider");
  }

  return context;
};

export const ChoiceProvider: FC<ChoiceProviderProps> = ({ children }) => {
  const { currentQuestion, setCurrentQuestion, setCurrentQuestionFile } = useCurrentSlideProvider();
  const { setCurrentQuestionType } = useSlidesProvider();
  const { t } = useTranslation();

  const {
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddChoice,
    handleAddUniqueChoice,
    handleChoiceTitleChange,
    handleDeleteChoice,
    handleChangeQuestionType,
    setUniqueCorrectAnswer,
    setMultipleCorrectAnswer,
  } = useChoices(currentQuestion, setCurrentQuestion, setCurrentQuestionType, setCurrentQuestionFile, t);

  const value = useMemo<ChoiceProviderContextType>(
    () => ({
      newChoiceTitle,
      setNewChoiceTitle,
      handleAddChoice,
      handleAddUniqueChoice,
      handleChoiceTitleChange,
      handleDeleteChoice,
      handleChangeQuestionType,
      setUniqueCorrectAnswer,
      setMultipleCorrectAnswer,
    }),
    [newChoiceTitle, currentQuestion],
  );

  return <ChoiceProviderContext.Provider value={value}>{children}</ChoiceProviderContext.Provider>;
};
