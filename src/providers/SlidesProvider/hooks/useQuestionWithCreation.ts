import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/services/api/questions";
import { Question } from "@/types/model/Question.model";

import { CreateInitialQuestionFormData } from "../utils";

const getErrorCode = (error: FetchBaseQueryError | SerializedError | undefined) => {
  if (error) {
    if ("originalStatus" in error) return error?.originalStatus?.toString() ?? "";
    if ("code" in error) return error.code ?? "";
    if ("status" in error) return error?.status?.toString() ?? "";
    return "0";
  }
};

export const useQuestionsWithCreation = (
  quizzId: string,
  currentQuestionType: QUESTION_TYPE,
  setQuestions: (questions: Question[]) => void,
  markQuestionForSelection: (orderNum: number | null) => void,
) => {
  const { t } = useTranslation();
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [createQuestion] = useCreateQuestionMutation();
  // Fetch all questions for the quizz.
  const { data: questions = [], isLoading: questionsLoading, error } = useGetAllQuestionQuery({ quizzId });

  // Sort the questions by orderNum.
  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => a.orderNum - b.orderNum);
  }, [questions]);

  useEffect(() => {
    if (!error && !errorCode && !questionsLoading) {
      setQuestions(sortedQuestions);
    }
  }, [sortedQuestions]);

  useEffect(() => {
    if (error) {
      const code = getErrorCode(error);
      if (code && code !== errorCode) {
        setErrorCode(code);
      }
    }
  }, [error]);

  // Create a new question using the current number of questions as orderNum.
  const handleCreateQuestion = useCallback(async () => {
    const orderNum = sortedQuestions.length + 1;
    markQuestionForSelection(orderNum);
    const formData: FormData = CreateInitialQuestionFormData(currentQuestionType, t);
    await createQuestion({ body: formData, quizzId });
  }, [sortedQuestions.length, currentQuestionType, quizzId, createQuestion, markQuestionForSelection]);

  useEffect(() => {
    if (!questionsLoading && questions.length === 0 && !errorCode && !error) {
      handleCreateQuestion().catch(error => {
        console.error("Failed to create question:", error);
      });
    }
  }, [questionsLoading, questions, errorCode, error, handleCreateQuestion]);

  return { handleCreateQuestion, questionsLoading, errorCode };
};
