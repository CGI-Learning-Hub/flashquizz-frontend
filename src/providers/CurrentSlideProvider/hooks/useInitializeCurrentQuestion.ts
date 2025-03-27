import { useEffect } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

import { areQuestionsEqual } from "../utils";

export const useInitializeCurrentQuestion = (
  questions: Question[],
  currentQuestion: Question | null,
  setCurrentQuestion: (question: Question | null) => void,
  setHasUploadFile: (hasUploadFile: boolean) => void,
) => {
  useEffect(() => {
    // If no questions available, reset current question to null
    if (questions.length === 0) {
      if (currentQuestion !== null) {
        setCurrentQuestion(null);
      }
      return;
    }

    const firstQuestion = questions[0];

    // If no question is currently selected, select the first one
    if (!currentQuestion) {
      setCurrentQuestion(firstQuestion);
      return;
    }
    // On cherche la question courante dans la liste, avec un fallback sur la première question
    const updatedQuestion = questions.find(q => q.id === currentQuestion.id) ?? firstQuestion;

    // Si la question a changé ou a été mise à jour, on la met à jour
    if (!areQuestionsEqual(currentQuestion, updatedQuestion)) {
      setCurrentQuestion(updatedQuestion);
      if (updatedQuestion.type === QUESTION_TYPE.PRESENTATION) {
        setHasUploadFile(false);
      }
    }
  }, [questions]);
};
