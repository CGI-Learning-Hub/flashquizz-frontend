import { useParams } from "next/navigation";
import { FC, createContext, useContext, useMemo, useRef, useState } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

import { useAutoUpdateQuestion } from "./hooks/useAutoUpdateQuestion";
import { useChoices } from "./hooks/useChoices";
import { useInitializeCurrentQuestion } from "./hooks/useInitializeCurrentQuestion";
import { useQuestionsWithCreation } from "./hooks/useQuestionWithCreation";
import { SlidesProviderContextType, SlidesProviderProps } from "./types";

const SlidesProviderContext = createContext<SlidesProviderContextType | null>(null);

export const useSlidesProvider = () => {
  const context = useContext(SlidesProviderContext);

  if (!context) {
    throw new Error("useSlidesProvider must be used withtin a SlidesProvider");
  }

  return context;
};

export const SlidesProvider: FC<SlidesProviderProps> = ({ children }) => {
  const params = useParams();
  const quizzId = params.quizzId as string;

  const addSlideButtonRef = useRef<HTMLButtonElement>(null);
  const [currentQuestionType, setCurrentQuestionType] = useState<QUESTION_TYPE>(QUESTION_TYPE.MULTIPLE);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentQuestionFile, setCurrentQuestionFile] = useState<File | null>(null);
  const [updatedCurrentQuestion, setUpdatedCurrentQuestion] = useState<Question | null>(null);

  // Fetch questions and set up mutation for creating a question.
  const { questions, handleCreateQuestion } = useQuestionsWithCreation(quizzId, addSlideButtonRef, currentQuestionType);

  // Automatically initialize the current question.
  useInitializeCurrentQuestion(
    questions,
    currentQuestion,
    updatedCurrentQuestion,
    setCurrentQuestion,
    addSlideButtonRef,
  );
  // Auto-update the question on changes.
  useAutoUpdateQuestion(updatedCurrentQuestion, currentQuestion?.id, quizzId, currentQuestionFile);

  // Handle choices for the current question.
  const {
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddChoice,
    handleAddUniqueChoice,
    handleChoiceTitleChange,
    handleDeleteChoice,
    setUniqueCorrectAnswer,
  } = useChoices(currentQuestion, setUpdatedCurrentQuestion);

  const value = useMemo<SlidesProviderContextType>(
    () => ({
      quizzId: quizzId,
      questions,
      handleCreateQuestion,
      addSlideButtonRef,
      currentQuestionType,
      setCurrentQuestionType,
      newChoiceTitle,
      setNewChoiceTitle,
      handleAddChoice,
      handleAddUniqueChoice,
      handleChoiceTitleChange,
      handleDeleteChoice,
      setUniqueCorrectAnswer,
      currentQuestion,
      currentQuestionFile,
      setCurrentQuestionFile,
      setUpdatedCurrentQuestion,
    }),
    [questions, quizzId, currentQuestionType, newChoiceTitle, currentQuestion, currentQuestionFile],
  );

  if (!quizzId) {
    return null;
  }

  return <SlidesProviderContext.Provider value={value}>{children}</SlidesProviderContext.Provider>;
};
