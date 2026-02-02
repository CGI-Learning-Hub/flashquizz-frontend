import { IGame } from "@/types/model/IGame.model";
import { IQuizz } from "@/types/model/IQuizz.model";
import { IRank } from "@/types/model/IRank.model";

export interface IPresentationClassementSlideProps {
  quizz?: IQuizz;
  game?: IGame | null;
  currentQuestionNumber?: number;
  maxQuestionSize?: number;
  gameMembersSize?: number;
  rankingList: IRank[] | null;
  showNextQuestion: () => void;
}
