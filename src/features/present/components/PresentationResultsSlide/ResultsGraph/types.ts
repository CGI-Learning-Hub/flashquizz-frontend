import { IChoiceCount } from "@/shared/types/model/IChoiceCount";

export interface IResultsGraphProps {
  results: IChoiceCount[];
  showCheckIcon?: boolean;
  showValues?: boolean;
}

export interface IStyledGraphProps {
  fewResponses?: boolean;
  maxHeight?: number | string;
}

export interface IStyledGraphItemProps {
  fewResponses?: boolean;
  paddingBottom?: number;
}
