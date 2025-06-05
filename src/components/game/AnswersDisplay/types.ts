import { IQuestion } from "@/types/model/Question.model";

export interface IAnswersDisplayProps {
  question: IQuestion | null;
  logout: () => void;
  titleQuiz: string;
  onTimerFinished: () => void;
}
