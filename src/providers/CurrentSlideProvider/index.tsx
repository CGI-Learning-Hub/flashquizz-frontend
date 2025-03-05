import { FC, createContext, useContext, useMemo, useState } from "react";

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
  const { quizzId, questions } = useSlidesProvider();

  useInitializeCurrentQuestion(questions, currentQuestion, setCurrentQuestion);
  useAutoUpdateQuestion(currentQuestion, currentQuestion?.id, quizzId, currentQuestionFile, questions);

  const value = useMemo<CurrentSlideProviderContextType>(
    () => ({
      currentQuestion,
      setCurrentQuestion,
      currentQuestionFile,
      setCurrentQuestionFile,
    }),
    [currentQuestion, currentQuestionFile],
  );

  return <CurrentSlideProviderContext.Provider value={value}>{children}</CurrentSlideProviderContext.Provider>;
};
