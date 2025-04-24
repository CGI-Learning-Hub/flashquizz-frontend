import { ColorFormat } from "react-countdown-circle-timer";

export type ICircleTimerProps = {
  size: number;
  strokeWidth: number;
  fontSize: number;
  duration: number;
  onComplete: () => void;
  backgroundColor?: ColorFormat;
  color?: ColorFormat;
  showContent?: boolean;
  finishedText?: string;
};

export type RenderTimeProps = {
  remainingTime: number;
  fontSize: number;
};
