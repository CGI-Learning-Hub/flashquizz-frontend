import { useEffect, useRef, useState } from "react";

import { useCreateQuestionMutation, useGetAllQuestionQuery } from "@/services/api/question.service";

import { createInitialQuestionFormData } from "./utils";

export const useQuestionsWithCreation = (quizzId: string, addSlideButtonRef: React.RefObject<HTMLButtonElement>) => {
  // Fetch questions using query.
  const { data: questions = [] } = useGetAllQuestionQuery({ quizzId });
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
    const body: FormData = createInitialQuestionFormData(orderNum);
    await createQuestion({ body, quizzId });
  };

  return { questions, handleCreateQuestion };
};
