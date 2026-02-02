import { ColorFormat } from "react-countdown-circle-timer";

export type ICircleTimerProps = {
  questionId?: number;
  defaultDuration: number;
  size: number;
  strokeWidth: number;
  fontSize: number | string;
  backgroundColor?: ColorFormat;
  showContent?: boolean;
  color?: ColorFormat;
  finishedText?: string;
  remainingTime?: number;
};

export type RenderTimeProps = {
  remainingTime: number;
  fontSize: number;
};
