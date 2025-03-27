import { useParams } from "next/navigation";
import { FC, createContext, useContext, useMemo, useRef, useState } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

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
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionType, setCurrentQuestionType] = useState<QUESTION_TYPE>(QUESTION_TYPE.MULTIPLE);
  const lastCreatedOrderNumRef = useRef<number | null>(null);

  const markQuestionForSelection = (orderNum: number | null) => {
    lastCreatedOrderNumRef.current = orderNum;
  };

  // Fetch questions and set up mutation for creating a question.
  const { handleCreateQuestion } = useQuestionsWithCreation(
    quizzId,
    QUESTION_TYPE.MULTIPLE,
    setQuestions,
    markQuestionForSelection,
  );

  const value = useMemo<SlidesProviderContextType>(
    () => ({
      quizzId: quizzId,
      questions,
      setQuestions,
      handleCreateQuestion,
      addSlideButtonRef,
      currentQuestionType,
      setCurrentQuestionType,
      lastCreatedOrderNumRef,
      markQuestionForSelection,
    }),
    [questions, quizzId, currentQuestionType, lastCreatedOrderNumRef],
  );

  if (!quizzId) {
    return null;
  }

  return <SlidesProviderContext.Provider value={value}>{children}</SlidesProviderContext.Provider>;
};
