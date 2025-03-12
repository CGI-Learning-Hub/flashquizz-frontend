import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";

import { QUESTION_TYPE } from "@/core/enum/questionType";
import { Question } from "@/types/model/Question.model";

import { useSlidesProvider } from "../SlidesProvider";
import { useAutoUpdateQuestion } from "./hooks/useAutoUpdateQuestion";
import { useInitializeCurrentQuestion } from "./hooks/useInitializeCurrentQuestion";
import { CurrentSlideProviderContextType, CurrentSlideProviderProps } from "./types";

const CurrentSlideProviderContext = createContext<CurrentSlideProviderContextType | null>(null);

export const useCurrentSlideProvider = () => {
  const context = useContext(CurrentSlideProviderContext);

  if (!context) {
    throw new Error("useCurrentSlideProvider must be used withtin a CurrentSlideProvider");
  }

  return context;
};

export const CurrentSlideProvider: FC<CurrentSlideProviderProps> = ({ children }) => {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentQuestionFile, setCurrentQuestionFile] = useState<File | null>(null);
  const [showFirstSlide, setShowFirstSlide] = useState<boolean>(false);
  const { quizzId, questions, lastCreatedOrderNumRef, markQuestionForSelection, addSlideButtonRef } =
    useSlidesProvider();
  const [hasTextZone, setHasTextZone] = useState(!!currentQuestion?.questionText);
  const [hasMediaZone, setHasMediaZone] = useState(
    currentQuestion?.questionText === "" && !!currentQuestion?.mediaFile,
  );
  const [hasUploadFile, setHasUploadFile] = useState(false);

  useInitializeCurrentQuestion(questions, currentQuestion, setCurrentQuestion, setHasUploadFile);
  useAutoUpdateQuestion(
    currentQuestion,
    currentQuestion?.id,
    quizzId,
    currentQuestionFile,
    questions,
    setCurrentQuestionFile,
    setCurrentQuestion,
  );

  useEffect(() => {
    if (showFirstSlide) {
      setCurrentQuestion(null);
    }
  }, [showFirstSlide]);

  useEffect(() => {
    if (lastCreatedOrderNumRef.current !== null && questions.length > 0) {
      const newQuestion = questions.find(q => q.orderNum === lastCreatedOrderNumRef.current);
      if (newQuestion) {
        setCurrentQuestion(newQuestion);
        setShowFirstSlide(false);
        markQuestionForSelection(null);

        setTimeout(() => {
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
    if (currentQuestion?.type === QUESTION_TYPE.PRESENTATION) {
      setHasTextZone(prev => prev || currentQuestion?.questionText !== "");
      setHasMediaZone(currentQuestion?.questionText === "" && !!currentQuestion?.mediaFile);
    }
  }, [currentQuestion]);

  const value = useMemo<CurrentSlideProviderContextType>(
    () => ({
      currentQuestion,
      setCurrentQuestion,
      currentQuestionFile,
      setCurrentQuestionFile,
      showFirstSlide,
      setShowFirstSlide,
      hasTextZone,
      hasMediaZone,
      setHasTextZone,
      setHasMediaZone,
      hasUploadFile,
      setHasUploadFile,
    }),
    [hasTextZone, hasMediaZone, currentQuestion, currentQuestionFile, hasUploadFile],
  );

  return <CurrentSlideProviderContext.Provider value={value}>{children}</CurrentSlideProviderContext.Provider>;
};
