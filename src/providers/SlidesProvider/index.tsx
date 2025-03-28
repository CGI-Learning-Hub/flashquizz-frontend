import { Loader } from "@cgi-learning-hub/ui";
import { useParams } from "next/navigation";
import { FC, createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

import { CustomError } from "@/components/CustomError";
import { ErrorCode } from "@/core/enum/errorCode";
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

  const markQuestionForSelection = useCallback((orderNum: number | null) => {
    lastCreatedOrderNumRef.current = orderNum;
  }, []);

  // Fetch questions and set up mutation for creating a question.
  const { handleCreateQuestion, questionsLoading, errorCode } = useQuestionsWithCreation(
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

  if (!questionsLoading && errorCode) {
    if (errorCode === (ErrorCode.ERROR404 as string)) {
      return (
        <CustomError
          titleI18nKey="flashquizz.error.quizz.dont.exist"
          descriptionI18nKey="flashquizz.error.quizz.dont.exist.description"
        />
      );
    } else if (errorCode === (ErrorCode.ERROR401 as string)) {
      return (
        <CustomError
          titleI18nKey="flashquizz.error.quizz.unauthorized"
          descriptionI18nKey="flashquizz.error.quizz.unauthorized.description"
        />
      );
    }
    return (
      <CustomError
        titleI18nKey="flashquizz.error.page.not.found"
        descriptionI18nKey="flashquizz.error.page.not.found.description"
      />
    );
  }

  if (questionsLoading) {
    return <Loader />;
  }

  return <SlidesProviderContext.Provider value={value}>{children}</SlidesProviderContext.Provider>;
};
