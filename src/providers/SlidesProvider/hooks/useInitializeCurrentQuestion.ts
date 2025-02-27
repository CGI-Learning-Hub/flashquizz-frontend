import { useEffect } from "react";

import { Question } from "@/types/model/Question.model";

export const useInitializeCurrentQuestion = (
  questions: Question[],
  currentQuestion: Question | null,
  updatedCurrentQuestion: Question | null,
  setCurrentQuestion: (question: Question) => void,
  addSlideButtonRef: React.RefObject<HTMLButtonElement>,
) => {
  useEffect(() => {
    if (questions.length > 0 && currentQuestion === null) {
      setCurrentQuestion(questions[0]);
    }
  }, [questions, currentQuestion, setCurrentQuestion, addSlideButtonRef]);

  useEffect(() => {
    if (updatedCurrentQuestion) {
      setCurrentQuestion(updatedCurrentQuestion);
    }
  }, [updatedCurrentQuestion, setCurrentQuestion]);
};
