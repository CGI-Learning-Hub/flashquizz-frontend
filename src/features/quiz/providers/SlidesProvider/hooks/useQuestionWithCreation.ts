import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useDefaultChoices } from "@/features/quiz/hooks/useDefaultChoices";
import { useInitialQuestion } from "@/features/quiz/hooks/useInitialQuestion";
import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/features/quiz/services/question.service";
import { IQuestion } from "@/shared/types/model/IQuestion.model";

const getErrorCode = (error: FetchBaseQueryError | SerializedError | undefined) => {
  if (error) {
    if ("originalStatus" in error) return error.originalStatus.toString();
    if ("code" in error) return error.code ?? "";
    if ("status" in error) return error.status.toString();
    return "0";
  }
};

export const useQuestionsWithCreation = (
  quizzId: string,
  setQuestions: (questions: IQuestion[]) => void,
  markQuestionForSelection: (orderNum: number | null) => void,
) => {
  const { defaultMultipleChoices } = useDefaultChoices();
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [createQuestion] = useCreateQuestionMutation();
  // Fetch all questions for the quizz.
  const { data: questions = [], isLoading: questionsLoading, error } = useGetAllQuestionQuery({ quizzId });
  const { initialMultipleQuestion } = useInitialQuestion(defaultMultipleChoices);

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
    markQuestionForSelection(sortedQuestions.length);
    await createQuestion({ body: initialMultipleQuestion, quizzId });
  }, [sortedQuestions.length, quizzId, createQuestion, markQuestionForSelection]);

  return { handleCreateQuestion, questionsLoading, errorCode };
};
