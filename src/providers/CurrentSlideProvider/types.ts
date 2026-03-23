import { SelectChangeEvent } from "@cgi-learning-hub/ui";
import { ChangeEvent, Dispatch, ReactNode, SetStateAction } from "react";

import { ColorPalette } from "@/core/enum/colorPalette";
import { QuestionType } from "@/core/enum/questionType";
import { IQuestion } from "@/types/model/IQuestion.model";

export interface ICurrentSlideProviderProps {
  children: ReactNode;
}

export interface ICurrentSlideProviderContext {
  currentQuestion: IQuestion | null;
  currentQuestionInputs: IQuestionInputs | null;
  setCurrent: Dispatch<SetStateAction<ICurrent>>;
  currentNewChoiceTitle: string;
  handleFileChange: (file: File | null) => void;
  handlePointsChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleQuestionTextChange: (value: string) => void;
  handleDeleteQuestionText: () => void;
  handleQuestionTextBlur: () => void;
  handleQuestionTypeChange: (questionType: QuestionType) => void;
  handleTitleBlur: () => void;
  handleTitleChange: (value: string) => void;
  handleTimeChange: (e: SelectChangeEvent<number>) => void;
  handlePollChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleNewChoiceTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleCreateChoice: () => void;
  handleDeleteChoice: (choiceId: number) => void;
  handleUpdateChoice: (choiceId: number, title: string, isCorrect: boolean) => void;
  setCurrentQuestion: (question: IQuestion | null) => void;
  hasUploadFile: boolean;
  setHasUploadFile: (value: SetStateAction<boolean>) => void;
  handleDeleteCurrentQuestion: () => Promise<void>;
  handleColorPaletteChange: (palette: ColorPalette) => void;
  handleMaxWordsChange: (maxWords: number) => void;
}

export interface IQuestionInputs extends IQuestion {
  file: File | null;
}

export interface ICurrent {
  question: IQuestion | null;
  inputs: IQuestionInputs | null;
}
