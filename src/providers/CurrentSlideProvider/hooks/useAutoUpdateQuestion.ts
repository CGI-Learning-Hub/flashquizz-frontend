import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { CreateQuestionFormData } from "@/providers/SlidesProvider/utils";
import { useUpdateQuestionMutation } from "@/services/api/questions";
import { Question } from "@/types/model/Question.model";

import { areQuestionsEqual } from "../utils";

export const useAutoUpdateQuestion = (
  currentQuestion: Question | null,
  questionId: number | undefined,
  quizzId: string,
  currentQuestionFile: File | null,
  questions: Question[],
  setCurrentQuestionFile: (file: File | null) => void,
  setCurrentQuestion: (currentQuestion: Question | null) => void,
) => {
  const [updateQuestion] = useUpdateQuestionMutation();
  const { t } = useTranslation();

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
      })
        .unwrap()
        .catch((error: FetchBaseQueryError | SerializedError) => {
          console.error("Erreur lors de la sauvegarde de la question:", error);
          setCurrentQuestionFile(null);
          setCurrentQuestion({
            ...currentQuestion,
            mediaFile: null,
            mediaType: null,
          });
          toast.error(t("flashquizz.notification.drop.file.question"));
        });
    }
  }, [currentQuestion, currentQuestionFile, updateQuestion]);
};
