import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { QuestionType } from "@/core/enum/questionType";
import { t } from "@/i18n";
import { useDeleteQuestionMutation } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

import { useSlidesProvider } from "../SlidesProvider";
import { useInputsQuestion } from "./hooks/useInputsQuestion";
import { ICurrentSlideProviderContext, ICurrentSlideProviderProps } from "./types";

const CurrentSlideProviderContext = createContext<ICurrentSlideProviderContext | null>(null);

export const useCurrentSlideProvider = () => {
  const context = useContext(CurrentSlideProviderContext);

  if (!context) {
    throw new Error("useCurrentSlideProvider must be used withtin a CurrentSlideProvider");
  }

  return context;
};

export const CurrentSlideProvider: FC<ICurrentSlideProviderProps> = ({ children }) => {
  const [currentQuestion, setCurrentQuestion] = useState<IQuestion | null>(null);
  const { quizzId, questions, lastCreatedOrderNumRef, markQuestionForSelection, addSlideButtonRef } =
    useSlidesProvider();
  const [hasUploadFile, setHasUploadFile] = useState<boolean>(false);
  const [deleteQuestion] = useDeleteQuestionMutation();

  const {
    currentQuestionInputs,
    currentNewChoiceTitle,
    handleFileChange,
    handlePointsChange,
    handleQuestionTextChange,
    handleDeleteQuestionText,
    handleQuestionTextBlur,
    handleQuestionTypeChange,
    handleTitleBlur,
    handleTitleChange,
    handleTimeChange,
    handlePollChange,
    handleNewChoiceTitleChange,
    handleCreateChoice,
    handleDeleteChoice,
    handleUpdateChoice,
  } = useInputsQuestion(currentQuestion, quizzId);

  useEffect(() => {
    const lastCreatedOrderNum = lastCreatedOrderNumRef.current;
    if (lastCreatedOrderNum !== null && questions.length > 0) {
      const newQuestion = questions.find(q => q.orderNum > lastCreatedOrderNum);
      if (newQuestion) {
        markQuestionForSelection(null);

        setTimeout(() => {
          setCurrentQuestion(newQuestion);
          if (addSlideButtonRef.current) {
            addSlideButtonRef.current.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }, 100); // wait for the slide to be added and all composants are mounted
      }
    }
  }, [questions]);

  useEffect(() => {
    const firstQuestionInput = questions[0];

    // If no question is currently selected, select the first one
    if (!currentQuestion) {
      setCurrentQuestion(firstQuestionInput);
      return;
    }

    // We look for the current question in the list, with a fallback on the first question
    const updatedQuestion = questions.find(q => q.id === currentQuestion.id) ?? firstQuestionInput;

    setCurrentQuestion(updatedQuestion);
    if (updatedQuestion.type === QuestionType.PRESENTATION) {
      setHasUploadFile(false);
    }
  }, [questions]);

  const handleDeleteCurrentQuestion = async () => {
    if (!currentQuestion) return;
    try {
      const response = await deleteQuestion({ quizzId: quizzId, questionId: currentQuestion.id.toString() });
      if (response.error) {
        throw new Error(t("flashquizz.notification.error.delete.quizz"));
      }
      toast.success(t("flashquizz.notification.success.delete.question"));
      const questionAfterDelete =
        questions.find(q => q.orderNum === currentQuestion.orderNum + 1) ??
        questions.find(q => q.orderNum === currentQuestion.orderNum - 1) ??
        null;
      setCurrentQuestion(questionAfterDelete);
    } catch (error) {
      toast.error(t("flashquizz.notification.error.delete.question"));
      console.error("erreur lors de la suppression", error);
    }
  };

  const value = useMemo<ICurrentSlideProviderContext>(
    () => ({
      currentQuestion,
      currentQuestionInputs,
      currentNewChoiceTitle,
      handleFileChange,
      handlePointsChange,
      handleQuestionTextChange,
      handleDeleteQuestionText,
      handleQuestionTextBlur,
      handleQuestionTypeChange,
      handleTitleBlur,
      handleTitleChange,
      handleTimeChange,
      handlePollChange,
      handleNewChoiceTitleChange,
      handleCreateChoice,
      handleDeleteChoice,
      handleUpdateChoice,
      setCurrentQuestion,
      hasUploadFile,
      setHasUploadFile,
      handleDeleteCurrentQuestion,
    }),
    [currentQuestion, currentQuestionInputs, currentNewChoiceTitle, hasUploadFile],
  );

  return <CurrentSlideProviderContext.Provider value={value}>{children}</CurrentSlideProviderContext.Provider>;
};
