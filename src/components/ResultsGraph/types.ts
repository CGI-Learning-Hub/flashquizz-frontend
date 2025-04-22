export interface ResultOption {
  id: string | number;
  label: string;
  count: number;
  color?: string;
}

export interface ResultsGraphProps {
  results: ResultOption[];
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

export interface StyledGraphProps {
  fewResponses?: boolean;
  maxHeight?: number | string;
}

export interface StyledGraphItemProps {
  fewResponses?: boolean;
  paddingBottom?: number;
}

export interface IconCheckWrapperProps {
  iconSize?: number;
}
