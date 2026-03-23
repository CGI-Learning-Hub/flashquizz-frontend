import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { QuestionType } from "@/core/enum/questionType";
import { t } from "@/i18n";
import { useDeleteQuestionMutation } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

import { useSlidesProvider } from "../SlidesProvider";
import { useInputsQuestion } from "./hooks/useInputsQuestion";
import { ICurrent, ICurrentSlideProviderContext, ICurrentSlideProviderProps, IQuestionInputs } from "./types";

const CurrentSlideProviderContext = createContext<ICurrentSlideProviderContext | null>(null);

export const useCurrentSlideProvider = () => {
  const context = useContext(CurrentSlideProviderContext);

  if (!context) {
    throw new Error("useCurrentSlideProvider must be used withtin a CurrentSlideProvider");
  }

  return context;
};

export const CurrentSlideProvider: FC<ICurrentSlideProviderProps> = ({ children }) => {
  const [current, setCurrent] = useState<ICurrent>({ question: null, inputs: null });
  const { quizzId, questions, lastCreatedOrderNumRef, markQuestionForSelection, addSlideButtonRef } =
    useSlidesProvider();
  const [hasUploadFile, setHasUploadFile] = useState<boolean>(false);
  const [deleteQuestion] = useDeleteQuestionMutation();

  const currentQuestion: IQuestion | null = current.question;

  const currentQuestionInputs: IQuestionInputs | null = current.inputs;

  const setCurrentQuestion: (question: IQuestion | null) => void = question => {
    setCurrent(prev => ({ question: question, inputs: prev.inputs }));
  };

  const setCurrentQuestionInputs: (inputs: IQuestionInputs | null) => void = inputs => {
    setCurrent(prev => ({ question: prev.question, inputs: inputs }));
  };

  const {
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
    handleColorPaletteChange,
    handleMaxWordsChange,
  } = useInputsQuestion(current, quizzId, setCurrentQuestionInputs);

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
    if (!currentQuestion) {
      return;
    }

    const updatedQuestion = questions.find(q => q.id === currentQuestion.id) ?? null;

    setCurrentQuestion(updatedQuestion);
    if (updatedQuestion?.type === QuestionType.PRESENTATION || updatedQuestion?.type === QuestionType.WORD_CLOUD) {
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
      setCurrent,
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
      handleColorPaletteChange,
      handleMaxWordsChange,
    }),
    [currentQuestion, currentQuestionInputs, currentNewChoiceTitle, hasUploadFile],
  );

  return <CurrentSlideProviderContext.Provider value={value}>{children}</CurrentSlideProviderContext.Provider>;
};
