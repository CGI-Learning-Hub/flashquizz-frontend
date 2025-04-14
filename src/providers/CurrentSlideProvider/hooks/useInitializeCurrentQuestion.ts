import { Dispatch, useEffect } from "react";

import { QuestionType } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

export const useInitializeCurrentQuestion = (
  questions: Question[],
  currentQuestion: Question | null,
  setCurrentQuestion: Dispatch<Question | null>,
  setHasUploadFile: Dispatch<boolean>,
) => {
  useEffect(() => {
    // If no questions available, reset current question to null
    if (!questions.length) return setCurrentQuestion(null);

    const firstQuestionInput = questions[0];

    // If no question is currently selected, select the first one
    if (!currentQuestion) return setCurrentQuestion(firstQuestionInput);

    // We look for the current question in the list, with a fallback on the first question
    const updatedQuestion = questions.find(q => q.id === currentQuestion.id) ?? firstQuestionInput;

    setCurrentQuestion(updatedQuestion);
    if (updatedQuestion.type === QuestionType.PRESENTATION) {
      setHasUploadFile(false);
    }
  }, [questions]);
};
