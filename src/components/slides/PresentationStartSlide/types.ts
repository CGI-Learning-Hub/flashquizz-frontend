import { IQuestion } from "@/types/model/IQuestion.model";

export interface IPresentationStartSlideProps {
  question: IQuestion | null;
  maxQuestionSize?: number;
  gameMembersSize: number;
  quizzTitle?: string;
}
