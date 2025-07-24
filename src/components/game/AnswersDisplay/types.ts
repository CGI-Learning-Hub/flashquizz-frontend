import { IQuestion } from "@/types/model/IQuestion.model";

export interface IAnswersDisplayProps {
  question: IQuestion | null;
  logout: () => void;
  onTimerFinished: () => void;
}
