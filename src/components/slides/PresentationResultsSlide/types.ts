import { IQuestion } from "@/types/model/IQuestion.model";

export interface IPresentationResultsSlideProps {
  question: IQuestion | null;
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
