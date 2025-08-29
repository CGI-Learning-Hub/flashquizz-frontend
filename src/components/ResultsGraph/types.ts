import { IChoiceCount } from "@/types/model/IChoiceCount";

export interface IResultsGraphProps {
  results: IChoiceCount[];
  maxHeight?: number | string;
  showCheckIcon?: boolean;
  showValues?: boolean;
  graphGap?: number;
  labelFontSize?: string | number;
  valuesFontSize?: string | number;
  paddingBottom?: number;
  iconSize?: number;
  dividerWidth?: number;
  dividerMargin?: number;
}

export interface IStyledGraphProps {
  fewResponses?: boolean;
  graphGap: number;
  maxHeight?: number | string;
}

export interface IStyledGraphItemProps {
  fewResponses?: boolean;
  graphGap: number;
  paddingBottom?: number;
}

export interface IIconCheckWrapperProps {
  iconSize?: number;
}
