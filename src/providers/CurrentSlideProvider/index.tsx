import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";

import { Question } from "@/types/model/Question.model";

import { useSlidesProvider } from "../SlidesProvider";
import { useInitializeCurrentQuestion } from "./hooks/useInitializeCurrentQuestion";
import { useInputsQuestion } from "./hooks/useInputsQuestion";
import { CurrentSlideProviderContextType, CurrentSlideProviderProps } from "./types";

const CurrentSlideProviderContext = createContext<CurrentSlideProviderContextType | null>(null);

export const useCurrentSlideProvider = () => {
  const context = useContext(CurrentSlideProviderContext);

  if (!context) {
    throw new Error("useCurrentSlideProvider must be used withtin a CurrentSlideProvider");
  }

  return context;
};

export const CurrentSlideProvider: FC<CurrentSlideProviderProps> = ({ children }) => {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const { quizzId, questions, lastCreatedOrderNumRef, markQuestionForSelection, addSlideButtonRef } =
    useSlidesProvider();
  const [hasUploadFile, setHasUploadFile] = useState<boolean>(false);

  useInitializeCurrentQuestion(questions, currentQuestion, setCurrentQuestion, setHasUploadFile);
  const {
    currentQuestionInputs,
    currentNewChoiceTitle,
    handleFileChange,
    handlePointsChange,
    handleQuestionTextChange,
    handleDeleteQuestionText,
    handleQuestionTextBlur,
    handleQuestionTypeChange,
    handleTitleBlur,
    handleTitleChange,
    handleTimeChange,
    handlePollChange,
    handleNewChoiceTitleChange,
    handleCreateChoice,
    handleDeleteChoice,
    handleUpdateChoice,
  } = useInputsQuestion(currentQuestion, quizzId);

  useEffect(() => {
    const lastCreatedOrderNum = lastCreatedOrderNumRef.current;
    if (lastCreatedOrderNum !== null && questions.length > 0) {
      const newQuestion = questions.find(q => q.orderNum > lastCreatedOrderNum);
      if (newQuestion) {
        setCurrentQuestion(newQuestion);
        markQuestionForSelection(null);

        setTimeout(() => {
          if (addSlideButtonRef.current) {
            addSlideButtonRef.current.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }, 100); // wait for the slide to be added and all composants are mounted
      }
    }
  }, [questions]);

  const value = useMemo<CurrentSlideProviderContextType>(
    () => ({
      currentQuestion,
      currentQuestionInputs,
      currentNewChoiceTitle,
      handleFileChange,
      handlePointsChange,
      handleQuestionTextChange,
      handleDeleteQuestionText,
      handleQuestionTextBlur,
      handleQuestionTypeChange,
      handleTitleBlur,
      handleTitleChange,
      handleTimeChange,
      handlePollChange,
      handleNewChoiceTitleChange,
      handleCreateChoice,
      handleDeleteChoice,
      handleUpdateChoice,
      setCurrentQuestion,
      hasUploadFile,
      setHasUploadFile,
    }),
    [currentQuestion, currentQuestionInputs, currentNewChoiceTitle, hasUploadFile],
  );

  return <CurrentSlideProviderContext.Provider value={value}>{children}</CurrentSlideProviderContext.Provider>;
};
