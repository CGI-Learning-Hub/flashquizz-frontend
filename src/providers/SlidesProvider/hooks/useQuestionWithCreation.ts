import { useCallback, useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/services/api/question.service";
import { Question } from "@/types/model/Question.model";

import { CreateInitialQuestionFormData } from "../utils";

export const useQuestionsWithCreation = (
  quizzId: string,
  addSlideButtonRef: React.RefObject<HTMLButtonElement>,
  currentQuestionType: QUESTION_TYPE,
  setQuestions: (questions: Question[]) => void,
) => {
  const { t } = useTranslation();
  // Fetch all questions for the quizz.
  const { data: questions = [], isLoading: questionsLoading } = useGetAllQuestionQuery({ quizzId });

  useEffect(() => {
    if (!questionsLoading && questions.length === 0) {
      handleCreateQuestion().catch(error => {
        console.error("Failed to create question:", error);
      });
    }
  }, [questionsLoading, questions]);

  // Sort the questions by orderNum.
  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => a.orderNum - b.orderNum);
  }, [questions]);

  useEffect(() => {
    setQuestions(sortedQuestions);
  }, [sortedQuestions, setQuestions]);

  const prevQuestionsLength = useRef(sortedQuestions.length);

  // Scroll the add slide button into view if a new question has been added.
  useEffect(() => {
    if (prevQuestionsLength.current < sortedQuestions.length) {
      addSlideButtonRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevQuestionsLength.current = sortedQuestions.length;
  }, [sortedQuestions, addSlideButtonRef]);

  const [createQuestion] = useCreateQuestionMutation();

  // Create a new question using the current number of questions as orderNum.
  const handleCreateQuestion = useCallback(async () => {
    const orderNum = sortedQuestions.length;
    const formData: FormData = CreateInitialQuestionFormData(orderNum, currentQuestionType, t);
    await createQuestion({ body: formData, quizzId });
  }, [sortedQuestions.length, currentQuestionType, quizzId, createQuestion]);

  return { handleCreateQuestion, questionsLoading };
};
