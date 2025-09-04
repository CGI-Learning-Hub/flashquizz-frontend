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

export interface IPresentationTransformedSizes {
  questionIconSize: number;
  titleFontSize: number;
  textFontSize: number;
  slidePadding: number;
  headerTextFontSize: number;
  slideMinPadding: number;
  scale: number;
  graphLabelFontSize: number;
  graphValuesFontSize: number;
  graphPaddingBottom: number;
  graphIconSize: number;
  graphDividerWidth: number;
  graphDividerMargin: number;
}
