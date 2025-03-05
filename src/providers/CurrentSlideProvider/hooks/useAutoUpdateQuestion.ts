import { useEffect } from "react";

import { CreateQuestionFormData } from "@/providers/SlidesProvider/utils";
import { useUpdateQuestionMutation } from "@/services/api/question.service";
import { Question } from "@/types/model/Question.model";

import { areQuestionsEqual } from "../utils";

export const useAutoUpdateQuestion = (
  currentQuestion: Question | null,
  questionId: number | undefined,
  quizzId: string,
  currentQuestionFile: File | null,
  questions: Question[],
) => {
  const [updateQuestion] = useUpdateQuestionMutation();

  useEffect(() => {
    if (currentQuestion && questionId) {
      const questionCurrent = questions.find(question => question.id === currentQuestion.id);
      if (!questionCurrent) {
        return;
      }
      if (areQuestionsEqual(currentQuestion, questionCurrent)) {
        return;
      }

      const formData = CreateQuestionFormData(currentQuestion, currentQuestionFile);
      void updateQuestion({
        body: formData,
        quizzId,
        questionId: questionId.toString(),
      });
    }
  }, [currentQuestion]);
};
