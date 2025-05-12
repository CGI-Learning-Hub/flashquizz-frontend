export interface IResultOption {
  id: string | number;
  label: string;
  count: number;
  color?: string;
}

export interface IResultsGraphProps {
  results: IResultOption[];
  maxHeight?: number | string;
  showCheckIcon?: boolean;
  showValues?: boolean;
  correctAnswerId?: string | number;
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
