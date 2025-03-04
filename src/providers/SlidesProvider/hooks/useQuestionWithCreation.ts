import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/services/api/question.service";

import { CreateInitialQuestionFormData } from "../utils";

export const useQuestionsWithCreation = (
  quizzId: string,
  addSlideButtonRef: React.RefObject<HTMLButtonElement>,
  currentQuestionType: QUESTION_TYPE,
) => {
  const { t } = useTranslation();
  // Fetch questions using query.
  const { data: questions = [] } = useGetAllQuestionQuery({ quizzId });
  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => a.orderNum - b.orderNum);
  }, [questions]);
  const [orderNum, setOrderNum] = useState<number>(0);
  const prevQuestionsLength = useRef(questions.length);

  // Update orderNum whenever questions change.
  useEffect(() => {
    setOrderNum(questions.length);
    if (prevQuestionsLength.current < orderNum) {
      addSlideButtonRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevQuestionsLength.current = orderNum;
  }, [questions]);

  // Set up mutation for creating a question.
  const [createQuestion] = useCreateQuestionMutation();

  // Handler for creating a new question.
  const handleCreateQuestion = async () => {
    const body: FormData = CreateInitialQuestionFormData(orderNum, currentQuestionType, t);
    await createQuestion({ body, quizzId });
  };

  return { questions: sortedQuestions, handleCreateQuestion };
};
