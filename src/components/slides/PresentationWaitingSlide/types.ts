export interface IPresentationWaitingSlideProps {
  title: string;
  timerDuration?: number;
  handleEndTimer: () => void;
}

export interface IPresentationWaitingTransformedSizes {
  textFontSize: number;
  timerSize: number;
  slidePadding: number;
  timerStrokeWidth: number;
}
