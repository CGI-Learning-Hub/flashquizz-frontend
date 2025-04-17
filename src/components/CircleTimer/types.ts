import { ColorFormat } from "react-countdown-circle-timer";

export type CircleTimerProps = {
  size: number;
  strokeWidth: number;
  fontSize: number;
  duration: number;
  onComplete: () => void;
  backgroundColor?: ColorFormat;
  color?: ColorFormat;
  showContent?: boolean;
};

export type RenderTimeProps = {
  remainingTime: number;
  fontSize: number;
};
