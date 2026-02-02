import { IChoiceCount } from "@/types/model/IChoiceCount";
import { IQuestion } from "@/types/model/IQuestion.model";
import { IQuizz } from "@/types/model/IQuizz.model";

export interface IPresentationResultsSlideProps {
  quizz?: IQuizz;
  question: IQuestion | null;
  gameMembersSize?: number;
  maxQuestionSize?: number;
  currentQuestionNumber?: number;
  allAnswersSize?: number;
  allResults: IChoiceCount[] | null;
  showRanking: () => void;
  showNextQuestion: () => void;
}
