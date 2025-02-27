import { useEffect } from "react";

import { createQuestionFormData } from "@/providers/SlidesProvider/utils";
import { useUpdateQuestionMutation } from "@/services/api/question.service";
import { Question } from "@/types/model/Question.model";

export const useAutoUpdateQuestion = (
  updatedCurrentQuestion: Question | null,
  questionId: number | undefined,
  quizzId: string,
  currentQuestionFile: File | null,
) => {
  const [updateQuestion] = useUpdateQuestionMutation();

  useEffect(() => {
    if (updatedCurrentQuestion && questionId) {
      const formData = createQuestionFormData(updatedCurrentQuestion, currentQuestionFile);
      void updateQuestion({
        body: formData,
        quizzId,
        questionId: questionId.toString(),
      });
    }
  }, [updatedCurrentQuestion, quizzId, currentQuestionFile]);
};
