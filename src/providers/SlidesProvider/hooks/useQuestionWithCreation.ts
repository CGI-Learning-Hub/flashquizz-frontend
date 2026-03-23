import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useCallback, useEffect, useMemo, useState } from "react";

import { QuestionType } from "@/core/enum/questionType";
import { useDefaultChoices } from "@/core/hooks/useDefaultChoices";
import { useInitialQuestion } from "@/core/hooks/useInitialQuestion";
import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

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

  const { data: questions = [], isLoading: questionsLoading, error } = useGetAllQuestionQuery({ quizzId });

  const { getInitialQuestionByType } = useInitialQuestion(defaultMultipleChoices);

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

  const handleCreateQuestion = useCallback(
    async (type?: QuestionType) => {
      markQuestionForSelection(sortedQuestions.length);
      const initialQuestion = getInitialQuestionByType(type);
      await createQuestion({ body: initialQuestion, quizzId });
    },
    [sortedQuestions.length, quizzId, createQuestion, markQuestionForSelection, getInitialQuestionByType],
  );

  return { handleCreateQuestion, questionsLoading, errorCode };
};
