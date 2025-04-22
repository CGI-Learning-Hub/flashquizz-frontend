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
  labelFontSize?: string | number;
  valuesFontSize?: string | number;
  paddingBottom?: number;
  iconSize?: number;
  dividerWidth?: number;
  dividerMargin?: number;
}

export interface IStyledGraphProps {
  fewResponses?: boolean;
  maxHeight?: number | string;
}

export interface IStyledGraphItemProps {
  fewResponses?: boolean;
  paddingBottom?: number;
}

export interface IIconCheckWrapperProps {
  iconSize?: number;
}
