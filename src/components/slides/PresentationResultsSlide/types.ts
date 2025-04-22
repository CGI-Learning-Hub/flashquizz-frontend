import { Question } from "@/types/model/Question.model";

export interface PresentationResultsSlideProps {
  question: Question;
}

export interface PresentationTransformedSizes {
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
